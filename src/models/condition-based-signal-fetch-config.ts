import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  triggerModeConditionBasedSignalFetchConfigSchema,
  type TriggerModeConditionBasedSignalFetchConfig,
} from "./trigger-mode-condition-based-signal-fetch-config.js";

export type ConditionBasedSignalFetchConfig = {
  /** The condition that must be satisfied to trigger a signal fetch. */
  conditionExpression: string;
  /** Indicates the mode in which the signal fetch is triggered. */
  triggerMode: TriggerModeConditionBasedSignalFetchConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conditionBasedSignalFetchConfigSchema: Schema<ConditionBasedSignalFetchConfig> =
  s.object<ConditionBasedSignalFetchConfig>(
    {
      conditionExpression: s.string(),
      triggerMode: triggerModeConditionBasedSignalFetchConfigSchema,
    },
    { additionalProperties: s.json() },
  );
