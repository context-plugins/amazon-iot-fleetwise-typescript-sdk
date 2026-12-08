import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomDecodingSignal = {
  /** The ID of the signal. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customDecodingSignalSchema: Schema<CustomDecodingSignal> = s.object<CustomDecodingSignal>(
  {
    id: s.string(),
  },
  { additionalProperties: s.json() },
);
