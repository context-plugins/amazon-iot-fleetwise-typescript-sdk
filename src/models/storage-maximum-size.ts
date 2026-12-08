import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unitStorageMaximumSizeSchema, type UnitStorageMaximumSize } from "./unit-storage-maximum-size.js";

export type StorageMaximumSize = {
  /** The data type of the data to store. */
  unit: UnitStorageMaximumSize;
  /** The maximum amount of time to store data. */
  value: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const storageMaximumSizeSchema: Schema<StorageMaximumSize> = s.object<StorageMaximumSize>(
  {
    unit: unitStorageMaximumSizeSchema,
    value: s.int(),
  },
  { additionalProperties: s.json() },
);
