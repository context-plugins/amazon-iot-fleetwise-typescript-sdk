import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { invalidSignalSchema, type InvalidSignal } from "./invalid-signal.js";

export type InvalidSignalsExceptionError = {
  message?: string;
  /** The signals which caused the exception. */
  invalidSignals?: InvalidSignal[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidSignalsExceptionErrorSchema: Schema<InvalidSignalsExceptionError> =
  s.object<InvalidSignalsExceptionError>(
    {
      message: s.optional(s.string()),
      invalidSignals: s.optional(s.array(s.lazy(() => invalidSignalSchema))),
    },
    { additionalProperties: s.json() },
  );
