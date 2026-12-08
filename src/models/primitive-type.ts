import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The primitive type (integer, floating point, boolean, etc.) for the ROS 2 primitive message
 * definition.
 */
export const PrimitiveType = {
  Bool: "BOOL",
  Byte: "BYTE",
  Char: "CHAR",
  Float32: "FLOAT32",
  Float64: "FLOAT64",
  Int8: "INT8",
  Uint8: "UINT8",
  Int16: "INT16",
  Uint16: "UINT16",
  Int32: "INT32",
  Uint32: "UINT32",
  Int64: "INT64",
  Uint64: "UINT64",
  String: "STRING",
  Wstring: "WSTRING",
} as const;
export type PrimitiveType = (typeof PrimitiveType)[keyof typeof PrimitiveType] | (string & {});

export const primitiveTypeSchema: EnumSchema<PrimitiveType> = s.enumOf<PrimitiveType>(PrimitiveType);
