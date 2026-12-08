import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listTypeSchema, type ListType } from "./list-type.js";
import { structuredMessageSchema, type StructuredMessage } from "./structured-message.js";

export type StructuredMessageListDefinition = {
  /** The name of the structured message list definition. */
  name: string;
  /** Exactly one member is set. */
  memberType: StructuredMessage;
  /** The type of list of the structured message list definition. */
  listType: ListType;
  /**
   * The capacity of the structured message list definition when the list type is FIXED_CAPACITY or
   * DYNAMIC_BOUNDED_CAPACITY.
   */
  capacity?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const structuredMessageListDefinitionSchema: Schema<StructuredMessageListDefinition> =
  s.object<StructuredMessageListDefinition>(
    {
      name: s.string(),
      memberType: structuredMessageSchema,
      listType: listTypeSchema,
      capacity: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
