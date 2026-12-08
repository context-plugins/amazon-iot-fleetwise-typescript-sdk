import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conditionBasedSignalFetchConfigSchema,
  type ConditionBasedSignalFetchConfig,
} from "./condition-based-signal-fetch-config.js";
import {
  timeBasedSignalFetchConfigSchema,
  type TimeBasedSignalFetchConfig,
} from "./time-based-signal-fetch-config.js";

/** Exactly one member is set. */
export type SignalFetchConfig = {
  timeBased?: TimeBasedSignalFetchConfig;
  conditionBased?: ConditionBasedSignalFetchConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const signalFetchConfigSchema: Schema<SignalFetchConfig> = s.object<SignalFetchConfig>(
  {
    timeBased: s.optional(s.lazy(() => timeBasedSignalFetchConfigSchema)),
    conditionBased: s.optional(s.lazy(() => conditionBasedSignalFetchConfigSchema)),
  },
  { additionalProperties: s.json() },
);
