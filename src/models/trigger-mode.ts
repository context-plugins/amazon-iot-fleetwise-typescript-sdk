import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether to collect data for all triggering events (ALWAYS). Specify (RISING_EDGE), or specify
 * only when the condition first evaluates to false. For example, triggering on "AirbagDeployed";
 * Users aren't interested on triggering when the airbag is already exploded; they only care about
 * the change from not deployed =&gt; deployed.
 */
export const TriggerMode = {
  Always: "ALWAYS",
  RisingEdge: "RISING_EDGE",
} as const;
export type TriggerMode = (typeof TriggerMode)[keyof typeof TriggerMode] | (string & {});

export const triggerModeSchema: EnumSchema<TriggerMode> = s.enumOf<TriggerMode>(TriggerMode);
