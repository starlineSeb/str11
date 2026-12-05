/**
 * STARLINE ATELIER // SERVER-VERIFIED ADMIN AUTHENTICATION CLIENT
 * - Passcodes and lockout counters live strictly on the Convex backend (never in client JS).
 * - Only an opaque, server-issued session token is held in sessionStorage and verified against Convex.
 */

const AUTH_SESSION_KEY = "starline_atelier_admin_session_v2";
const LOCKOUT_UNTIL_KEY = "starline_atelier_admin_lockout_until_v2";
const AUTH_EVENT = "starline:admin-auth-changed";

interface AuthSession {
  token: string;
  expiresAt: number;
}

export function getConvexUrl(): string {
  const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env || {};
  const raw =
    env.Convex_URL ||
    env.CONVEX_URL ||
    env.VITE_CONVEX_URL ||
    env.VITE_Convex_URL ||
    "";
  return String(raw).trim().replace(/\/+$/, "");
}

export function getAdminSessionToken(): string {
  if (typeof window === "undefined") return "";
  try {
    const raw = window.sessionStorage.getItem(AUTH_SESSION_KEY);
    if (!raw) return "";
    const session = JSON.parse(raw) as AuthSession;
    if (!session.token || !session.expiresAt || Date.now() > session.expiresAt) {
      window.sessionStorage.removeItem(AUTH_SESSION_KEY);
      return "";
    }
    return session.token;
  } catch {
    return "";
  }
}

export function isAdminAuthenticated(): boolean {
  return Boolean(getAdminSessionToken());
}

export function getLockoutStatus(): {
  isLocked: boolean;
  remainingSeconds: number;
  failedAttempts: number;
} {
  if (typeof window === "undefined") {
    return { isLocked: false, remainingSeconds: 0, failedAttempts: 0 };
  }
  const raw = window.sessionStorage.getItem(LOCKOUT_UNTIL_KEY);
  const lockedUntil = raw ? Number(raw) : 0;
  const now = Date.now();
  if (lockedUntil > now) {
    return {
      isLocked: true,
      remainingSeconds: Math.ceil((lockedUntil - now) / 1000),
      failedAttempts: 5
    };
  }
  if (raw) window.sessionStorage.removeItem(LOCKOUT_UNTIL_KEY);
  return { isLocked: false, remainingSeconds: 0, failedAttempts: 0 };
}

/**
 * Verifies the stored session token against Convex `auth:verifySession`.
 * Automatically clears forged or expired tokens from sessionStorage.
 */
export async function validateSessionWithServer(): Promise<boolean> {
  const token = getAdminSessionToken();
  const convexUrl = getConvexUrl();
  if (!token || !convexUrl) {
    if (token && !convexUrl) {
      clearLocalSession();
    }
    return false;
  }

  try {
    const response = await fetch(`${convexUrl}/api/query`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        path: "auth:verifySession",
        args: { token },
        format: "json"
      })
    });
    if (!response.ok) return false;
    const payload = (await response.json()) as {
      status?: string;
      value?: { valid?: boolean; expiresAt?: number };
    };
    const isValid = Boolean(payload?.status === "success" && payload?.value?.valid);
    if (!isValid) {
      clearLocalSession();
    }
    return isValid;
  } catch {
    return false;
  }
}

export async function verifyAndLoginAdmin(passcode: string): Promise<{
  success: boolean;
  error?: string;
}> {
  const trimmed = passcode.trim();
  if (!trimmed) {
    return { success: false, error: "Please enter the Atelier Master Passcode." };
  }

  const convexUrl = getConvexUrl();
  if (!convexUrl) {
    return {
      success: false,
      error: "Convex Cloud backend (Convex_URL) is not configured. Admin login requires server verification."
    };
  }

  try {
    const response = await fetch(`${convexUrl}/api/mutation`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        path: "auth:login",
        args: { passcode: trimmed },
        format: "json"
      })
    });

    if (!response.ok) {
      return { success: false, error: `Authentication server error (HTTP ${response.status}).` };
    }

    const payload = (await response.json()) as {
      status?: string;
      errorMessage?: string;
      value?: {
        success: boolean;
        token?: string;
        expiresAt?: number;
        error?: string;
        lockedUntil?: number;
      };
    };

    if (payload?.status !== "success" || !payload.value) {
      return {
        success: false,
        error: payload?.errorMessage || "Unable to verify credentials with Convex."
      };
    }

    const result = payload.value;
    if (!result.success || !result.token || !result.expiresAt) {
      if (result.lockedUntil && result.lockedUntil > Date.now()) {
        window.sessionStorage.setItem(LOCKOUT_UNTIL_KEY, String(result.lockedUntil));
      }
      return { success: false, error: result.error || "Invalid passcode." };
    }

    window.sessionStorage.removeItem(LOCKOUT_UNTIL_KEY);
    window.sessionStorage.setItem(
      AUTH_SESSION_KEY,
      JSON.stringify({ token: result.token, expiresAt: result.expiresAt } satisfies AuthSession)
    );
    window.dispatchEvent(new CustomEvent(AUTH_EVENT));
    return { success: true };
  } catch {
    return {
      success: false,
      error: "Network error reaching Convex authentication service."
    };
  }
}

export async function updateAdminPasscode(
  currentPasscode: string,
  newPasscode: string
): Promise<{ success: boolean; error?: string }> {
  const token = getAdminSessionToken();
  const convexUrl = getConvexUrl();
  if (!token || !convexUrl) {
    return { success: false, error: "Active server session required." };
  }
  if (newPasscode.trim().length < 8) {
    return {
      success: false,
      error: "New passcode must be at least 8 characters long."
    };
  }

  try {
    const response = await fetch(`${convexUrl}/api/mutation`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        path: "auth:changePasscode",
        args: {
          token,
          currentPasscode: currentPasscode.trim(),
          newPasscode: newPasscode.trim()
        },
        format: "json"
      })
    });

    if (!response.ok) {
      return { success: false, error: `Server error (HTTP ${response.status}).` };
    }

    const payload = (await response.json()) as {
      status?: string;
      errorMessage?: string;
      value?: { success: boolean; error?: string };
    };

    if (payload?.status !== "success" || !payload.value) {
      return { success: false, error: payload?.errorMessage || "Failed to update passcode." };
    }

    return payload.value;
  } catch {
    return { success: false, error: "Network error updating passcode." };
  }
}

function clearLocalSession(): void {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(AUTH_SESSION_KEY);
  window.dispatchEvent(new CustomEvent(AUTH_EVENT));
}

export function logoutAdmin(): void {
  if (typeof window === "undefined") return;
  const token = getAdminSessionToken();
  const convexUrl = getConvexUrl();
  clearLocalSession();

  if (token && convexUrl) {
    void fetch(`${convexUrl}/api/mutation`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        path: "auth:logout",
        args: { token },
        format: "json"
      })
    }).catch(() => {});
  }
}

export function subscribeToAdminAuth(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener(AUTH_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(AUTH_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}
