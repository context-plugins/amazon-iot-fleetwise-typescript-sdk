import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data type for the custom property. */
export const DataTypeCustomProperty = {
  Int8: "INT8",
  Uint8: "UINT8",
  Int16: "INT16",
  Uint16: "UINT16",
  Int32: "INT32",
  Uint32: "UINT32",
  Int64: "INT64",
  Uint64: "UINT64",
  Boolean: "BOOLEAN",
  Float: "FLOAT",
  Double: "DOUBLE",
  String: "STRING",
  UnixTimestamp: "UNIX_TIMESTAMP",
  Int8Array: "INT8_ARRAY",
  Uint8Array: "UINT8_ARRAY",
  Int16Array: "INT16_ARRAY",
  Uint16Array: "UINT16_ARRAY",
  Int32Array: "INT32_ARRAY",
  Uint32Array: "UINT32_ARRAY",
  Int64Array: "INT64_ARRAY",
  Uint64Array: "UINT64_ARRAY",
  BooleanArray: "BOOLEAN_ARRAY",
  FloatArray: "FLOAT_ARRAY",
  DoubleArray: "DOUBLE_ARRAY",
  StringArray: "STRING_ARRAY",
  UnixTimestampArray: "UNIX_TIMESTAMP_ARRAY",
  Unknown: "UNKNOWN",
  Struct: "STRUCT",
  StructArray: "STRUCT_ARRAY",
} as const;
export type DataTypeCustomProperty =
  | (typeof DataTypeCustomProperty)[keyof typeof DataTypeCustomProperty]
  | (string & {});

export const dataTypeCustomPropertySchema: EnumSchema<DataTypeCustomProperty> =
  s.enumOf<DataTypeCustomProperty>(DataTypeCustomProperty);
