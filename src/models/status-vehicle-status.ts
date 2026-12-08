import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of a campaign, which can be one of the following: CREATED - The campaign exists but is
 * not yet approved. READY - The campaign is approved but has not been deployed to the vehicle. Data
 * has not arrived at the vehicle yet. HEALTHY - The campaign is deployed to the vehicle. SUSPENDED
 * - The campaign is suspended and data collection is paused. DELETING - The campaign is being
 * removed from the vehicle. READY_FOR_CHECKIN - The campaign is approved and waiting for vehicle
 * check-in before deployment.
 */
export const StatusVehicleStatus = {
  Created: "CREATED",
  Ready: "READY",
  Healthy: "HEALTHY",
  Suspended: "SUSPENDED",
  Deleting: "DELETING",
  ReadyForCheckin: "READY_FOR_CHECKIN",
} as const;
export type StatusVehicleStatus =
  | (typeof StatusVehicleStatus)[keyof typeof StatusVehicleStatus]
  | (string & {});

export const statusVehicleStatusSchema: EnumSchema<StatusVehicleStatus> =
  s.enumOf<StatusVehicleStatus>(StatusVehicleStatus);
