import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateVehicleFleetRequest = {
  /** The unique ID of the vehicle to disassociate from the fleet. */
  vehicleName: string;
  /** The unique ID of a fleet. */
  fleetId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateVehicleFleetRequestSchema: Schema<DisassociateVehicleFleetRequest> =
  s.object<DisassociateVehicleFleetRequest>(
    {
      vehicleName: s.string(),
      fleetId: s.string(),
    },
    { additionalProperties: s.json() },
  );
