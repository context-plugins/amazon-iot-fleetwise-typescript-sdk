import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TimeBasedCollectionScheme = {
  /**
   * The time period (in milliseconds) to decide how often to collect data. For example, if the time
   * period is 60000, the Edge Agent software collects data once every minute.
   */
  periodMs: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timeBasedCollectionSchemeSchema: Schema<TimeBasedCollectionScheme> =
  s.object<TimeBasedCollectionScheme>(
    {
      periodMs: s.int(),
    },
    { additionalProperties: s.json() },
  );
