import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The time increment type. */
export const UnitStorageMinimumTimeToLive = {
  Hours: "HOURS",
  Days: "DAYS",
  Weeks: "WEEKS",
} as const;
export type UnitStorageMinimumTimeToLive =
  | (typeof UnitStorageMinimumTimeToLive)[keyof typeof UnitStorageMinimumTimeToLive]
  | (string & {});

export const unitStorageMinimumTimeToLiveSchema: EnumSchema<UnitStorageMinimumTimeToLive> =
  s.enumOf<UnitStorageMinimumTimeToLive>(UnitStorageMinimumTimeToLive);
