import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisassociateVehicleFleet = {
  IoTAutobahnControlPlaneDisassociateVehicleFleet: "IoTAutobahnControlPlane.DisassociateVehicleFleet",
} as const;
export type XAmzTargetDisassociateVehicleFleet =
  | (typeof XAmzTargetDisassociateVehicleFleet)[keyof typeof XAmzTargetDisassociateVehicleFleet]
  | (string & {});

export const xAmzTargetDisassociateVehicleFleetSchema: EnumSchema<XAmzTargetDisassociateVehicleFleet> =
  s.enumOf<XAmzTargetDisassociateVehicleFleet>(XAmzTargetDisassociateVehicleFleet);
