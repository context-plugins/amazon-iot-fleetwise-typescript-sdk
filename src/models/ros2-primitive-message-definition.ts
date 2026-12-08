import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { primitiveTypeSchema, type PrimitiveType } from "./primitive-type.js";

export type Ros2PrimitiveMessageDefinition = {
  /**
   * The primitive type (integer, floating point, boolean, etc.) for the ROS 2 primitive message
   * definition.
   */
  primitiveType: PrimitiveType;
  /**
   * The offset used to calculate the signal value. Combined with scaling, the calculation is value
   * = raw_value * scaling + offset.
   */
  offset?: number;
  /** A multiplier used to decode the message. */
  scaling?: number;
  /** An optional attribute specifying the upper bound for STRING and WSTRING. */
  upperBound?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ros2PrimitiveMessageDefinitionSchema: Schema<Ros2PrimitiveMessageDefinition> =
  s.object<Ros2PrimitiveMessageDefinition>(
    {
      primitiveType: primitiveTypeSchema,
      offset: s.optional(s.float64()),
      scaling: s.optional(s.float64()),
      upperBound: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
