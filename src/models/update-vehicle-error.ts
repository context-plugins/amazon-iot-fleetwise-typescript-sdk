import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateVehicleError = {
  /** The ID of the vehicle with the error. */
  vehicleName?: string;
  /** The relevant HTTP error code (400+). */
  code?: number;
  /** A message associated with the error. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateVehicleErrorSchema: Schema<UpdateVehicleError> = s.object<UpdateVehicleError>(
  {
    vehicleName: s.optional(s.string()),
    code: s.optional(s.int()),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
