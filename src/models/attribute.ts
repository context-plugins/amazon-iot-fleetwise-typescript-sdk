import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTypeAttributeSchema, type DataTypeAttribute } from "./data-type-attribute.js";

export type Attribute = {
  /**
   * The fully qualified name of the attribute. For example, the fully qualified name of an
   * attribute might be Vehicle.Body.Engine.Type.
   */
  fullyQualifiedName: string;
  /** The specified data type of the attribute. */
  dataType: DataTypeAttribute;
  /** A brief description of the attribute. */
  description?: string;
  /** The scientific unit for the attribute. */
  unit?: string;
  /** A list of possible values an attribute can be assigned. */
  allowedValues?: string[];
  /** The specified possible minimum value of the attribute. */
  min?: number;
  /** The specified possible maximum value of the attribute. */
  max?: number;
  /** A specified value for the attribute. */
  assignedValue?: string;
  /** The default value of the attribute. */
  defaultValue?: string;
  /** The deprecation message for the node or the branch that was moved or deleted. */
  deprecationMessage?: string;
  /** A comment in addition to the description. */
  comment?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributeSchema: Schema<Attribute> = s.object<Attribute>(
  {
    fullyQualifiedName: s.string(),
    dataType: dataTypeAttributeSchema,
    description: s.optional(s.string()),
    unit: s.optional(s.string()),
    allowedValues: s.optional(s.array(s.string())),
    min: s.optional(s.float64()),
    max: s.optional(s.float64()),
    assignedValue: s.optional(s.string()),
    defaultValue: s.optional(s.string()),
    deprecationMessage: s.optional(s.string()),
    comment: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
