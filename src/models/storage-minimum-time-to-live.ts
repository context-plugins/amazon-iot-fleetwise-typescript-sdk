import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  unitStorageMinimumTimeToLiveSchema,
  type UnitStorageMinimumTimeToLive,
} from "./unit-storage-minimum-time-to-live.js";

export type StorageMinimumTimeToLive = {
  /** The time increment type. */
  unit: UnitStorageMinimumTimeToLive;
  /** The minimum amount of time to store the data. */
  value: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const storageMinimumTimeToLiveSchema: Schema<StorageMinimumTimeToLive> =
  s.object<StorageMinimumTimeToLive>(
    {
      unit: unitStorageMinimumTimeToLiveSchema,
      value: s.int(),
    },
    { additionalProperties: s.json() },
  );
