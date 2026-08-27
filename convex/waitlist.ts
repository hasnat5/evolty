// convex/waitlist.ts
import { mutation } from "./_generated/server"
import { v } from "convex/values"

export const joinWaitlist = mutation({
  args: {
    email: v.string(),
  },
  handler: async (ctx, args) => {
    const id = await ctx.db.insert("waitlist", {
      email: args.email,
    })
    return id
  },
})
