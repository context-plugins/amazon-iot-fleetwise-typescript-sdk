import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidSignal = {
  /** The name of the signal that isn't valid. */
  name?: string;
  /** A message about why the signal isn't valid. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidSignalSchema: Schema<InvalidSignal> = s.object<InvalidSignal>(
  {
    name: s.optional(s.string()),
    reason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
