import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TimestreamResources = {
  /** The name of the registered Amazon Timestream database. */
  timestreamDatabaseName: string;
  /** The name of the registered Amazon Timestream database table. */
  timestreamTableName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timestreamResourcesSchema: Schema<TimestreamResources> = s.object<TimestreamResources>(
  {
    timestreamDatabaseName: s.string(),
    timestreamTableName: s.string(),
  },
  { additionalProperties: s.json() },
);
