import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ros2PrimitiveMessageDefinitionSchema,
  type Ros2PrimitiveMessageDefinition,
} from "./ros2-primitive-message-definition.js";

/** Exactly one member is set. */
export type PrimitiveMessageDefinition = {
  ros2PrimitiveMessageDefinition?: Ros2PrimitiveMessageDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const primitiveMessageDefinitionSchema: Schema<PrimitiveMessageDefinition> =
  s.object<PrimitiveMessageDefinition>(
    {
      ros2PrimitiveMessageDefinition: s.optional(s.lazy(() => ros2PrimitiveMessageDefinitionSchema)),
    },
    { additionalProperties: s.json() },
  );
