import { type RouterOutputs } from "~/trpc/react";

export type EventItem = RouterOutputs["event"]["list"][number];
