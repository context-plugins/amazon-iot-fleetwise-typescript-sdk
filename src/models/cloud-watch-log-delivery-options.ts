import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logTypeSchema, type LogType } from "./log-type.js";

export type CloudWatchLogDeliveryOptions = {
  /** The type of log to send data to Amazon CloudWatch Logs. */
  logType: LogType;
  /** The Amazon CloudWatch Logs group the operation sends data to. */
  logGroupName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudWatchLogDeliveryOptionsSchema: Schema<CloudWatchLogDeliveryOptions> =
  s.object<CloudWatchLogDeliveryOptions>(
    {
      logType: logTypeSchema,
      logGroupName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
