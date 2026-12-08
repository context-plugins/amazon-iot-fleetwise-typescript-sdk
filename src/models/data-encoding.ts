import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether the property is binary data. */
export const DataEncoding = {
  Binary: "BINARY",
  Typed: "TYPED",
} as const;
export type DataEncoding = (typeof DataEncoding)[keyof typeof DataEncoding] | (string & {});

export const dataEncodingSchema: EnumSchema<DataEncoding> = s.enumOf<DataEncoding>(DataEncoding);
