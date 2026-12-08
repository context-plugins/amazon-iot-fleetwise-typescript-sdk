import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { storageMaximumSizeSchema, type StorageMaximumSize } from "./storage-maximum-size.js";
import {
  storageMinimumTimeToLiveSchema,
  type StorageMinimumTimeToLive,
} from "./storage-minimum-time-to-live.js";

export type DataPartitionStorageOptions = {
  maximumSize: StorageMaximumSize;
  /** The folder name for the data partition under the campaign storage folder. */
  storageLocation: string;
  minimumTimeToLive: StorageMinimumTimeToLive;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataPartitionStorageOptionsSchema: Schema<DataPartitionStorageOptions> =
  s.object<DataPartitionStorageOptions>(
    {
      maximumSize: storageMaximumSizeSchema,
      storageLocation: s.string(),
      minimumTimeToLive: storageMinimumTimeToLiveSchema,
    },
    { additionalProperties: s.json() },
  );
