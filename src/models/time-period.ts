import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unitSchema, type Unit } from "./unit.js";

export type TimePeriod = {
  /** A unit of time. */
  unit: Unit;
  /** A number of time units. */
  value: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timePeriodSchema: Schema<TimePeriod> = s.object<TimePeriod>(
  {
    unit: unitSchema,
    value: s.int(),
  },
  { additionalProperties: s.json() },
);
