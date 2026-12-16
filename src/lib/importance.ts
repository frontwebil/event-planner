import { type Importance } from "~/lib/validators/events";

export const IMPORTANCE_META: Record<
  Importance,
  { label: string; color: "default" | "warning" | "error" }
> = {
  NORMAL: { label: "Normal", color: "default" },
  IMPORTANT: { label: "Important", color: "warning" },
  CRITICAL: { label: "Critical", color: "error" },
};
