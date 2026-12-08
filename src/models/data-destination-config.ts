import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mqttTopicConfigSchema, type MqttTopicConfig } from "./mqtt-topic-config.js";
import { s3ConfigSchema, type S3Config } from "./s3-config.js";
import { timestreamConfigSchema, type TimestreamConfig } from "./timestream-config.js";

/** Exactly one member is set. */
export type DataDestinationConfig = {
  s3Config?: S3Config;
  timestreamConfig?: TimestreamConfig;
  mqttTopicConfig?: MqttTopicConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataDestinationConfigSchema: Schema<DataDestinationConfig> = s.object<DataDestinationConfig>(
  {
    s3Config: s.optional(s.lazy(() => s3ConfigSchema)),
    timestreamConfig: s.optional(s.lazy(() => timestreamConfigSchema)),
    mqttTopicConfig: s.optional(s.lazy(() => mqttTopicConfigSchema)),
  },
  { additionalProperties: s.json() },
);
