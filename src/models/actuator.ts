import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTypeSchema, type DataType } from "./data-type.js";

export type Actuator = {
  /**
   * The fully qualified name of the actuator. For example, the fully qualified name of an actuator
   * might be Vehicle.Front.Left.Door.Lock.
   */
  fullyQualifiedName: string;
  /** The specified data type of the actuator. */
  dataType: DataType;
  /** A brief description of the actuator. */
  description?: string;
  /** The scientific unit for the actuator. */
  unit?: string;
  /** A list of possible values an actuator can take. */
  allowedValues?: string[];
  /** The specified possible minimum value of an actuator. */
  min?: number;
  /** The specified possible maximum value of an actuator. */
  max?: number;
  /** A specified value for the actuator. */
  assignedValue?: string;
  /** The deprecation message for the node or the branch that was moved or deleted. */
  deprecationMessage?: string;
  /** A comment in addition to the description. */
  comment?: string;
  /**
   * The fully qualified name of the struct node for the actuator if the data type of the actuator
   * is Struct or StructArray. For example, the struct fully qualified name of an actuator might be
   * Vehicle.Door.LockStruct.
   */
  structFullyQualifiedName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actuatorSchema: Schema<Actuator> = s.object<Actuator>(
  {
    fullyQualifiedName: s.string(),
    dataType: dataTypeSchema,
    description: s.optional(s.string()),
    unit: s.optional(s.string()),
    allowedValues: s.optional(s.array(s.string())),
    min: s.optional(s.float64()),
    max: s.optional(s.float64()),
    assignedValue: s.optional(s.string()),
    deprecationMessage: s.optional(s.string()),
    comment: s.optional(s.string()),
    structFullyQualifiedName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
