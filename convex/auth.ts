import { mutationGeneric as mutation, queryGeneric as query } from "convex/server";
import { v } from "convex/values";

const STUDIO_SALT = "starline_atelier_dallas_salt_v1::";
const SESSION_TTL_MS = 4 * 60 * 60 * 1000; // 4 hours
const MAX_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 60 * 1000; // 60 seconds

// Initial bootstrap digest (used only if neither studio_settings nor Convex ADMIN_PASSCODE env is set)
const INITIAL_BOOTSTRAP_HASH =
  "654f0c12ef1494f2e6b8813781f02b90a88ef745730ebf8a50a48a7ccc3a46d0";

const PASSCODE_SETTING_KEY = "admin_passcode_hash";
const LOCKOUT_SETTING_KEY = "admin_lockout";

async function sha256Hex(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function hashPasscode(passcode: string): Promise<string> {
  return sha256Hex(`${STUDIO_SALT}${passcode.trim()}`);
}

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function generateSessionToken(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function getExpectedPasscodeHash(ctx: any): Promise<string> {
  const stored = await ctx.db
    .query("studio_settings")
    .withIndex("by_key", (q: any) => q.eq("key", PASSCODE_SETTING_KEY))
    .first();

  if (stored?.value) {
    return String(stored.value);
  }

  const envPasscode =
    typeof process !== "undefined" && process.env?.ADMIN_PASSCODE
      ? String(process.env.ADMIN_PASSCODE).trim()
      : "";

  if (envPasscode) {
    return hashPasscode(envPasscode);
  }

  return INITIAL_BOOTSTRAP_HASH;
}

interface LockoutRecord {
  failedAttempts: number;
  lockedUntil: number;
}

async function getLockoutRecord(ctx: any): Promise<{ id: any | null; state: LockoutRecord }> {
  const row = await ctx.db
    .query("studio_settings")
    .withIndex("by_key", (q: any) => q.eq("key", LOCKOUT_SETTING_KEY))
    .first();

  if (!row?.value) {
    return { id: null, state: { failedAttempts: 0, lockedUntil: 0 } };
  }

  try {
    const parsed = JSON.parse(row.value) as LockoutRecord;
    return {
      id: row._id,
      state: {
        failedAttempts: Number(parsed.failedAttempts) || 0,
        lockedUntil: Number(parsed.lockedUntil) || 0
      }
    };
  } catch {
    return { id: row._id, state: { failedAttempts: 0, lockedUntil: 0 } };
  }
}

async function saveLockoutRecord(ctx: any, id: any | null, state: LockoutRecord): Promise<void> {
  const value = JSON.stringify(state);
  if (id) {
    await ctx.db.patch(id, { value, updatedAt: Date.now() });
  } else {
    await ctx.db.insert("studio_settings", {
      key: LOCKOUT_SETTING_KEY,
      value,
      updatedAt: Date.now()
    });
  }
}

/**
 * Enforces an active server-side admin session on protected Convex mutations.
 */
export async function requireAdminSession(ctx: any, sessionToken: string): Promise<void> {
  const token = (sessionToken || "").trim();
  if (!token) {
    throw new Error("Unauthorized: missing admin session token.");
  }

  const session = await ctx.db
    .query("admin_sessions")
    .withIndex("by_token", (q: any) => q.eq("token", token))
    .first();

  if (!session) {
    throw new Error("Unauthorized: invalid admin session.");
  }

  if (Date.now() > Number(session.expiresAt)) {
    await ctx.db.delete(session._id);
    throw new Error("Unauthorized: admin session expired.");
  }
}

export const login = mutation({
  args: { passcode: v.string() },
  handler: async (ctx, args) => {
    const now = Date.now();
    const { id: lockoutId, state: lockout } = await getLockoutRecord(ctx);

    if (lockout.lockedUntil > now) {
      const remainingSeconds = Math.ceil((lockout.lockedUntil - now) / 1000);
      return {
        success: false,
        error: `Security cooldown active. Please wait ${remainingSeconds}s before trying again.`,
        lockedUntil: lockout.lockedUntil
      };
    }

    const trimmed = args.passcode.trim();
    if (!trimmed) {
      return { success: false, error: "Please enter the Atelier Master Passcode." };
    }

    const [candidateHash, expectedHash] = await Promise.all([
      hashPasscode(trimmed),
      getExpectedPasscodeHash(ctx)
    ]);

    if (!safeEqual(candidateHash, expectedHash)) {
      const failedAttempts = (lockout.lockedUntil > 0 ? 0 : lockout.failedAttempts) + 1;
      const lockedUntil = failedAttempts >= MAX_ATTEMPTS ? now + LOCKOUT_DURATION_MS : 0;
      await saveLockoutRecord(ctx, lockoutId, { failedAttempts, lockedUntil });

      if (lockedUntil > 0) {
        return {
          success: false,
          error: `Too many failed attempts. Console locked for ${Math.ceil(
            LOCKOUT_DURATION_MS / 1000
          )} seconds.`,
          lockedUntil
        };
      }

      const attemptsLeft = Math.max(0, MAX_ATTEMPTS - failedAttempts);
      return {
        success: false,
        error: `Invalid passcode. ${attemptsLeft} ${
          attemptsLeft === 1 ? "attempt" : "attempts"
        } remaining before temporary lockout.`
      };
    }

    if (lockoutId && (lockout.failedAttempts > 0 || lockout.lockedUntil > 0)) {
      await saveLockoutRecord(ctx, lockoutId, { failedAttempts: 0, lockedUntil: 0 });
    }

    const token = generateSessionToken();
    const expiresAt = now + SESSION_TTL_MS;
    await ctx.db.insert("admin_sessions", {
      token,
      createdAt: now,
      expiresAt
    });

    return {
      success: true,
      token,
      expiresAt
    };
  }
});

export const verifySession = query({
  args: { token: v.string() },
  handler: async (ctx, args) => {
    const token = args.token.trim();
    if (!token) return { valid: false };

    const session = await ctx.db
      .query("admin_sessions")
      .withIndex("by_token", (q: any) => q.eq("token", token))
      .first();

    if (!session || Date.now() > Number(session.expiresAt)) {
      return { valid: false };
    }

    return { valid: true, expiresAt: Number(session.expiresAt) };
  }
});

export const logout = mutation({
  args: { token: v.string() },
  handler: async (ctx, args) => {
    const token = args.token.trim();
    if (!token) return { ok: true };

    const session = await ctx.db
      .query("admin_sessions")
      .withIndex("by_token", (q: any) => q.eq("token", token))
      .first();

    if (session) {
      await ctx.db.delete(session._id);
    }
    return { ok: true };
  }
});

export const changePasscode = mutation({
  args: {
    token: v.string(),
    currentPasscode: v.string(),
    newPasscode: v.string()
  },
  handler: async (ctx, args) => {
    await requireAdminSession(ctx, args.token);

    if (args.newPasscode.trim().length < 8) {
      return {
        success: false,
        error: "New passcode must be at least 8 characters long."
      };
    }

    const [currentHash, expectedHash] = await Promise.all([
      hashPasscode(args.currentPasscode),
      getExpectedPasscodeHash(ctx)
    ]);

    if (!safeEqual(currentHash, expectedHash)) {
      return { success: false, error: "Current passcode is incorrect." };
    }

    const newHash = await hashPasscode(args.newPasscode);
    const existing = await ctx.db
      .query("studio_settings")
      .withIndex("by_key", (q: any) => q.eq("key", PASSCODE_SETTING_KEY))
      .first();

    if (existing) {
      await ctx.db.patch(existing._id, { value: newHash, updatedAt: Date.now() });
    } else {
      await ctx.db.insert("studio_settings", {
        key: PASSCODE_SETTING_KEY,
        value: newHash,
        updatedAt: Date.now()
      });
    }

    return { success: true };
  }
});
