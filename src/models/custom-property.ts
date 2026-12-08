import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataEncodingSchema, type DataEncoding } from "./data-encoding.js";
import { dataTypeCustomPropertySchema, type DataTypeCustomProperty } from "./data-type-custom-property.js";

export type CustomProperty = {
  /**
   * The fully qualified name of the custom property. For example, the fully qualified name of a
   * custom property might be ComplexDataTypes.VehicleDataTypes.SVMCamera.FPS.
   */
  fullyQualifiedName: string;
  /** The data type for the custom property. */
  dataType: DataTypeCustomProperty;
  /** Indicates whether the property is binary data. */
  dataEncoding?: DataEncoding;
  /** A brief description of the custom property. */
  description?: string;
  /** The deprecation message for the node or the branch that was moved or deleted. */
  deprecationMessage?: string;
  /** A comment in addition to the description. */
  comment?: string;
  /**
   * The fully qualified name of the struct node for the custom property if the data type of the
   * custom property is Struct or StructArray.
   */
  structFullyQualifiedName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customPropertySchema: Schema<CustomProperty> = s.object<CustomProperty>(
  {
    fullyQualifiedName: s.string(),
    dataType: dataTypeCustomPropertySchema,
    dataEncoding: s.optional(s.lazy(() => dataEncodingSchema)),
    description: s.optional(s.string()),
    deprecationMessage: s.optional(s.string()),
    comment: s.optional(s.string()),
    structFullyQualifiedName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
