import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VehicleMiddleware = {
  /** The name of the vehicle middleware. */
  name: string;
  /** The protocol name of the vehicle middleware. @default "ROS_2" */
  protocolName?: "ROS_2";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vehicleMiddlewareSchema: Schema<VehicleMiddleware> = s.object<VehicleMiddleware>(
  {
    name: s.string(),
    protocolName: s.defaulted(s.literal("ROS_2"), "ROS_2"),
  },
  { additionalProperties: s.json() },
);
