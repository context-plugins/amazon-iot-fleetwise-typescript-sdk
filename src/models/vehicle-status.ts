import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVehicleStatusSchema, type StatusVehicleStatus } from "./status-vehicle-status.js";

export type VehicleStatus = {
  /** The name of a campaign. */
  campaignName?: string;
  /** The unique ID of the vehicle. */
  vehicleName?: string;
  /**
   * The status of a campaign, which can be one of the following: CREATED - The campaign exists but
   * is not yet approved. READY - The campaign is approved but has not been deployed to the vehicle.
   * Data has not arrived at the vehicle yet. HEALTHY - The campaign is deployed to the vehicle.
   * SUSPENDED - The campaign is suspended and data collection is paused. DELETING - The campaign is
   * being removed from the vehicle. READY_FOR_CHECKIN - The campaign is approved and waiting for
   * vehicle check-in before deployment.
   */
  status?: StatusVehicleStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vehicleStatusSchema: Schema<VehicleStatus> = s.object<VehicleStatus>(
  {
    campaignName: s.optional(s.string()),
    vehicleName: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusVehicleStatusSchema)),
  },
  { additionalProperties: s.json() },
);
