import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TimeBasedSignalFetchConfig = {
  /** The frequency with which the signal fetch will be executed. */
  executionFrequencyMs: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timeBasedSignalFetchConfigSchema: Schema<TimeBasedSignalFetchConfig> =
  s.object<TimeBasedSignalFetchConfig>(
    {
      executionFrequencyMs: s.int(),
    },
    { additionalProperties: s.json() },
  );
