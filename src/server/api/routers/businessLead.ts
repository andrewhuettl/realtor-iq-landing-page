import { z } from "zod";

import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import { businessLeads } from "~/server/db/schema";

export const businessLeadRouter = createTRPCRouter({
  create: publicProcedure
    .input(
      z.object({
        name: z.string().min(1, "Name is required"),
        email: z.string().email("Please enter a valid email"),
        phone: z.string().min(1, "Phone number is required"),
        brokerage: z.string().optional(),
        marketArea: z.string().optional(),
        message: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      await ctx.db.insert(businessLeads).values({
        name: input.name,
        email: input.email,
        phone: input.phone,
        brokerage: input.brokerage ?? null,
        marketArea: input.marketArea ?? null,
        message: input.message ?? null,
      });

      return { success: true };
    }),
});
