import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetVehicleRequest = {
  /** The ID of the vehicle to retrieve information about. */
  vehicleName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getVehicleRequestSchema: Schema<GetVehicleRequest> = s.object<GetVehicleRequest>(
  {
    vehicleName: s.string(),
  },
  { additionalProperties: s.json() },
);
