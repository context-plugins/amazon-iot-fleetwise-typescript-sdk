import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateVehicleResponse = {
  /** The unique ID of the created vehicle. */
  vehicleName?: string;
  /** The ARN of the created vehicle. */
  arn?: string;
  /** The ARN of a created or validated Amazon Web Services IoT thing. */
  thingArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVehicleResponseSchema: Schema<CreateVehicleResponse> = s.object<CreateVehicleResponse>(
  {
    vehicleName: s.optional(s.string()),
    arn: s.optional(s.string()),
    thingArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
