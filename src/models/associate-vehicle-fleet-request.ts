import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateVehicleFleetRequest = {
  /** The unique ID of the vehicle to associate with the fleet. */
  vehicleName: string;
  /** The ID of a fleet. */
  fleetId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateVehicleFleetRequestSchema: Schema<AssociateVehicleFleetRequest> =
  s.object<AssociateVehicleFleetRequest>(
    {
      vehicleName: s.string(),
      fleetId: s.string(),
    },
    { additionalProperties: s.json() },
  );
