import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataPartitionStorageOptionsSchema,
  type DataPartitionStorageOptions,
} from "./data-partition-storage-options.js";
import {
  dataPartitionUploadOptionsSchema,
  type DataPartitionUploadOptions,
} from "./data-partition-upload-options.js";

export type DataPartition = {
  /**
   * The ID of the data partition. The data partition ID must be unique within a campaign. You can
   * establish a data partition as the default partition for a campaign by using default as the ID.
   */
  id: string;
  storageOptions: DataPartitionStorageOptions;
  uploadOptions?: DataPartitionUploadOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataPartitionSchema: Schema<DataPartition> = s.object<DataPartition>(
  {
    id: s.string(),
    storageOptions: dataPartitionStorageOptionsSchema,
    uploadOptions: s.optional(s.lazy(() => dataPartitionUploadOptionsSchema)),
  },
  { additionalProperties: s.json() },
);
