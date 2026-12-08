import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates the mode in which the signal fetch is triggered. */
export const TriggerModeConditionBasedSignalFetchConfig = {
  Always: "ALWAYS",
  RisingEdge: "RISING_EDGE",
} as const;
export type TriggerModeConditionBasedSignalFetchConfig =
  | (typeof TriggerModeConditionBasedSignalFetchConfig)[keyof typeof TriggerModeConditionBasedSignalFetchConfig]
  | (string & {});

export const triggerModeConditionBasedSignalFetchConfigSchema: EnumSchema<TriggerModeConditionBasedSignalFetchConfig> =
  s.enumOf<TriggerModeConditionBasedSignalFetchConfig>(TriggerModeConditionBasedSignalFetchConfig);
