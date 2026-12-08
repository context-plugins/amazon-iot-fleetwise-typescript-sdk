import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MqttTopicConfig = {
  /** The ARN of the MQTT topic. */
  mqttTopicArn: string;
  /**
   * The ARN of the role that grants Amazon Web Services IoT FleetWise permission to access and act
   * on messages sent to the MQTT topic.
   */
  executionRoleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mqttTopicConfigSchema: Schema<MqttTopicConfig> = s.object<MqttTopicConfig>(
  {
    mqttTopicArn: s.string(),
    executionRoleArn: s.string(),
  },
  { additionalProperties: s.json() },
);
