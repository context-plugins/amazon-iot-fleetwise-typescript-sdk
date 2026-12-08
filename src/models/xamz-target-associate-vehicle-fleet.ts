import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAssociateVehicleFleet = {
  IoTAutobahnControlPlaneAssociateVehicleFleet: "IoTAutobahnControlPlane.AssociateVehicleFleet",
} as const;
export type XAmzTargetAssociateVehicleFleet =
  | (typeof XAmzTargetAssociateVehicleFleet)[keyof typeof XAmzTargetAssociateVehicleFleet]
  | (string & {});

export const xAmzTargetAssociateVehicleFleetSchema: EnumSchema<XAmzTargetAssociateVehicleFleet> =
  s.enumOf<XAmzTargetAssociateVehicleFleet>(XAmzTargetAssociateVehicleFleet);
