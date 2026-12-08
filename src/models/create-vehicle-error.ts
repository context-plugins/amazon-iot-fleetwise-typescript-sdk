import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateVehicleError = {
  /** The ID of the vehicle with the error. */
  vehicleName?: string;
  /** An HTTP error code. */
  code?: string;
  /** A description of the HTTP error. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVehicleErrorSchema: Schema<CreateVehicleError> = s.object<CreateVehicleError>(
  {
    vehicleName: s.optional(s.string()),
    code: s.optional(s.string()),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
