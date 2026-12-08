import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The value type of the signal. The default value is INTEGER. */
export const SignalValueType = {
  Integer: "INTEGER",
  FloatingPoint: "FLOATING_POINT",
} as const;
export type SignalValueType = (typeof SignalValueType)[keyof typeof SignalValueType] | (string & {});

export const signalValueTypeSchema: EnumSchema<SignalValueType> = s.enumOf<SignalValueType>(SignalValueType);
