import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { triggerModeSchema, type TriggerMode } from "./trigger-mode.js";

export type ConditionBasedCollectionScheme = {
  /**
   * The logical expression used to recognize what data to collect. For example,
   * $variable.`Vehicle.OutsideAirTemperature` &gt;= 105.0.
   */
  expression: string;
  /**
   * The minimum duration of time between two triggering events to collect data, in milliseconds. If
   * a signal changes often, you might want to collect data at a slower rate.
   */
  minimumTriggerIntervalMs?: number;
  /**
   * Whether to collect data for all triggering events (ALWAYS). Specify (RISING_EDGE), or specify
   * only when the condition first evaluates to false. For example, triggering on "AirbagDeployed";
   * Users aren't interested on triggering when the airbag is already exploded; they only care about
   * the change from not deployed =&gt; deployed.
   */
  triggerMode?: TriggerMode;
  /** Specifies the version of the conditional expression language. */
  conditionLanguageVersion?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conditionBasedCollectionSchemeSchema: Schema<ConditionBasedCollectionScheme> =
  s.object<ConditionBasedCollectionScheme>(
    {
      expression: s.string(),
      minimumTriggerIntervalMs: s.optional(s.int()),
      triggerMode: s.optional(s.lazy(() => triggerModeSchema)),
      conditionLanguageVersion: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
