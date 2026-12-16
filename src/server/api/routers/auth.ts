import bcrypt from "bcryptjs";
import { TRPCError } from "@trpc/server";

import { registerSchema } from "~/lib/validators/auth";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const authRouter = createTRPCRouter({
  register: publicProcedure
    .input(registerSchema)
    .mutation(async ({ ctx, input }) => {
      const existing = await ctx.db.user.findUnique({
        where: { email: input.email },
      });

      if (existing) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "A user with this email already exists",
        });
      }

      const passwordHash = await bcrypt.hash(input.password, 10);

      await ctx.db.user.create({
        data: {
          name: input.name,
          email: input.email,
          password: passwordHash,
        },
      });

      return { success: true };
    }),
});