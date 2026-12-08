import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timePeriodSchema, type TimePeriod } from "./time-period.js";

export type PeriodicStateTemplateUpdateStrategy = {
  stateTemplateUpdateRate: TimePeriod;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const periodicStateTemplateUpdateStrategySchema: Schema<PeriodicStateTemplateUpdateStrategy> =
  s.object<PeriodicStateTemplateUpdateStrategy>(
    {
      stateTemplateUpdateRate: timePeriodSchema,
    },
    { additionalProperties: s.json() },
  );
