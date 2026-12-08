import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomStruct = {
  /**
   * The fully qualified name of the custom structure. For example, the fully qualified name of a
   * custom structure might be ComplexDataTypes.VehicleDataTypes.SVMCamera.
   */
  fullyQualifiedName: string;
  /** A brief description of the custom structure. */
  description?: string;
  /** The deprecation message for the node or the branch that was moved or deleted. */
  deprecationMessage?: string;
  /** A comment in addition to the description. */
  comment?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customStructSchema: Schema<CustomStruct> = s.object<CustomStruct>(
  {
    fullyQualifiedName: s.string(),
    description: s.optional(s.string()),
    deprecationMessage: s.optional(s.string()),
    comment: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
