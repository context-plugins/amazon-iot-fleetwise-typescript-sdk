import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudWatchLogDeliveryOptionsSchema,
  type CloudWatchLogDeliveryOptions,
} from "./cloud-watch-log-delivery-options.js";

export type PutLoggingOptionsRequest = {
  cloudWatchLogDelivery: CloudWatchLogDeliveryOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putLoggingOptionsRequestSchema: Schema<PutLoggingOptionsRequest> =
  s.object<PutLoggingOptionsRequest>(
    {
      cloudWatchLogDelivery: cloudWatchLogDeliveryOptionsSchema,
    },
    { additionalProperties: s.json() },
  );
