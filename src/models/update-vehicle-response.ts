import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateVehicleResponse = {
  /** The ID of the updated vehicle. */
  vehicleName?: string;
  /** The ARN of the updated vehicle. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateVehicleResponseSchema: Schema<UpdateVehicleResponse> = s.object<UpdateVehicleResponse>(
  {
    vehicleName: s.optional(s.string()),
    arn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
