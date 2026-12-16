import { TRPCError } from "@trpc/server";

import {
  eventFormSchema,
  eventIdSchema,
  eventListSchema,
  eventUpdateSchema,
} from "~/lib/validators/events";
import { createTRPCRouter, protectedProcedure } from "~/server/api/trpc";

export const eventRouter = createTRPCRouter({
  list: protectedProcedure.input(eventListSchema).query(({ ctx, input }) => {
    const search = input.search?.trim();

    return ctx.db.event.findMany({
      where: {
        userId: ctx.session.user.id,
        importance: input.importance?.length
          ? { in: input.importance }
          : undefined,
        OR: search
          ? [
              { title: { contains: search, mode: "insensitive" } },
              { description: { contains: search, mode: "insensitive" } },
            ]
          : undefined,
      },
      orderBy: { date: "asc" },
    });
  }),

  create: protectedProcedure
    .input(eventFormSchema)
    .mutation(({ ctx, input }) => {
      return ctx.db.event.create({
        data: {
          ...input,
          userId: ctx.session.user.id,
        },
      });
    }),

  update: protectedProcedure
    .input(eventUpdateSchema)
    .mutation(async ({ ctx, input }) => {
      const { id, ...data } = input;

      const result = await ctx.db.event.updateMany({
        where: { id, userId: ctx.session.user.id },
        data,
      });

      if (result.count === 0) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Event not found" });
      }

      return { id };
    }),

  delete: protectedProcedure
    .input(eventIdSchema)
    .mutation(async ({ ctx, input }) => {
      const result = await ctx.db.event.deleteMany({
        where: { id: input.id, userId: ctx.session.user.id },
      });

      if (result.count === 0) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Event not found" });
      }

      return { id: input.id };
    }),
});
