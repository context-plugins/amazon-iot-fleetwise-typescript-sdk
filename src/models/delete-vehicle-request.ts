import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteVehicleRequest = {
  /** The ID of the vehicle to delete. */
  vehicleName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteVehicleRequestSchema: Schema<DeleteVehicleRequest> = s.object<DeleteVehicleRequest>(
  {
    vehicleName: s.string(),
  },
  { additionalProperties: s.json() },
);
