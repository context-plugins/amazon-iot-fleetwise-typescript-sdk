import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of list of the structured message list definition. */
export const ListType = {
  FixedCapacity: "FIXED_CAPACITY",
  DynamicUnboundedCapacity: "DYNAMIC_UNBOUNDED_CAPACITY",
  DynamicBoundedCapacity: "DYNAMIC_BOUNDED_CAPACITY",
} as const;
export type ListType = (typeof ListType)[keyof typeof ListType] | (string & {});

export const listTypeSchema: EnumSchema<ListType> = s.enumOf<ListType>(ListType);
