import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  primitiveMessageDefinitionSchema,
  type PrimitiveMessageDefinition,
} from "./primitive-message-definition.js";
import {
  structuredMessageFieldNameAndDataTypePairSchema,
  type StructuredMessageFieldNameAndDataTypePair,
} from "./structured-message-field-name-and-data-type-pair.js";
import {
  structuredMessageListDefinitionSchema,
  type StructuredMessageListDefinition,
} from "./structured-message-list-definition.js";

/** Exactly one member is set. */
export type StructuredMessage = {
  /** Exactly one member is set. */
  primitiveMessageDefinition?: PrimitiveMessageDefinition;
  structuredMessageListDefinition?: StructuredMessageListDefinition;
  /** Represents a struct type node of the complex data structure. */
  structuredMessageDefinition?: StructuredMessageFieldNameAndDataTypePair[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const structuredMessageSchema: Schema<StructuredMessage> = s.object<StructuredMessage>(
  {
    primitiveMessageDefinition: s.optional(s.lazy(() => primitiveMessageDefinitionSchema)),
    structuredMessageListDefinition: s.optional(s.lazy(() => structuredMessageListDefinitionSchema)),
    structuredMessageDefinition: s.optional(
      s.array(s.lazy(() => structuredMessageFieldNameAndDataTypePairSchema)),
    ),
  },
  { additionalProperties: s.json() },
);
