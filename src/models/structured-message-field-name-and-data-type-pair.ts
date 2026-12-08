import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { structuredMessageSchema, type StructuredMessage } from "./structured-message.js";

export type StructuredMessageFieldNameAndDataTypePair = {
  /**
   * The field name of the structured message. It determines how a data value is referenced in the
   * target language.
   */
  fieldName: string;
  /** Exactly one member is set. */
  dataType: StructuredMessage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const structuredMessageFieldNameAndDataTypePairSchema: Schema<StructuredMessageFieldNameAndDataTypePair> =
  s.object<StructuredMessageFieldNameAndDataTypePair>(
    {
      fieldName: s.string(),
      dataType: structuredMessageSchema,
    },
    { additionalProperties: s.json() },
  );
