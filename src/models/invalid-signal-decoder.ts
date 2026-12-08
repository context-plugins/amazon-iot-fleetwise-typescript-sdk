import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonSchema, type Reason } from "./reason.js";

export type InvalidSignalDecoder = {
  /** The name of a signal decoder that isn't valid. */
  name?: string;
  /** A message about why the signal decoder isn't valid. */
  reason?: Reason;
  /** The possible cause for the invalid signal decoder. */
  hint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidSignalDecoderSchema: Schema<InvalidSignalDecoder> = s.object<InvalidSignalDecoder>(
  {
    name: s.optional(s.string()),
    reason: s.optional(s.lazy(() => reasonSchema)),
    hint: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
