import { z } from "zod";

export const IMPORTANCE_VALUES = ["NORMAL", "IMPORTANT", "CRITICAL"] as const;

export const importanceSchema = z.enum(IMPORTANCE_VALUES);

export const eventFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Title is required")
    .max(100, "Title must be at most 100 characters"),
  description: z
    .string()
    .trim()
    .max(1000, "Description must be at most 1000 characters"),
  date: z.date({ required_error: "Date is required" }),
  importance: importanceSchema,
});

export const eventUpdateSchema = eventFormSchema.extend({
  id: z.string(),
});

export const eventIdSchema = z.object({
  id: z.string(),
});

export const eventListSchema = z.object({
  search: z.string().trim().optional(),
  importance: z.array(importanceSchema).optional(),
});

export type Importance = z.infer<typeof importanceSchema>;
export type EventFormInput = z.infer<typeof eventFormSchema>;
export type EventListInput = z.infer<typeof eventListSchema>;
