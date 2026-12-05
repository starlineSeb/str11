import { mutationGeneric as mutation, queryGeneric as query } from "convex/server";
import { v } from "convex/values";
import { requireAdminSession } from "./auth";

export const getPortfolio = query({
  args: { section: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("portfolio_collections")
      .withIndex("by_section", (q: any) => q.eq("section", args.section))
      .first();

    if (!existing) return null;
    try {
      return JSON.parse(existing.itemsJson as string);
    } catch {
      return null;
    }
  }
});

export const savePortfolio = mutation({
  args: {
    sessionToken: v.string(),
    section: v.string(),
    itemsJson: v.string()
  },
  handler: async (ctx, args) => {
    await requireAdminSession(ctx, args.sessionToken);

    const section = args.section.trim();
    if (!section || section.length > 100) {
      throw new Error("Invalid portfolio section identifier.");
    }
    if (args.itemsJson.length > 980_000) {
      throw new Error("Portfolio payload exceeds size limit.");
    }

    const existing = await ctx.db
      .query("portfolio_collections")
      .withIndex("by_section", (q: any) => q.eq("section", section))
      .first();

    if (existing) {
      await ctx.db.patch(existing._id, {
        itemsJson: args.itemsJson,
        updatedAt: Date.now()
      });
      return existing._id;
    }

    return await ctx.db.insert("portfolio_collections", {
      section,
      itemsJson: args.itemsJson,
      updatedAt: Date.now()
    });
  }
});

export const generateUploadUrl = mutation({
  args: { sessionToken: v.string() },
  handler: async (ctx, args) => {
    await requireAdminSession(ctx, args.sessionToken);
    return await ctx.storage.generateUploadUrl();
  }
});

export const getImageUrl = mutation({
  args: {
    sessionToken: v.string(),
    storageId: v.string()
  },
  handler: async (ctx, args) => {
    await requireAdminSession(ctx, args.sessionToken);
    return await ctx.storage.getUrl(args.storageId as any);
  }
});
