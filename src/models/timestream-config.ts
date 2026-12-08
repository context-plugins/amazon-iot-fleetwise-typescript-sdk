import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TimestreamConfig = {
  /** The Amazon Resource Name (ARN) of the Amazon Timestream table. */
  timestreamTableArn: string;
  /**
   * The Amazon Resource Name (ARN) of the task execution role that grants Amazon Web Services IoT
   * FleetWise permission to deliver data to the Amazon Timestream table.
   */
  executionRoleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timestreamConfigSchema: Schema<TimestreamConfig> = s.object<TimestreamConfig>(
  {
    timestreamTableArn: s.string(),
    executionRoleArn: s.string(),
  },
  { additionalProperties: s.json() },
);
