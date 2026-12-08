import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteVehicle = {
  IoTAutobahnControlPlaneDeleteVehicle: "IoTAutobahnControlPlane.DeleteVehicle",
} as const;
export type XAmzTargetDeleteVehicle =
  | (typeof XAmzTargetDeleteVehicle)[keyof typeof XAmzTargetDeleteVehicle]
  | (string & {});

export const xAmzTargetDeleteVehicleSchema: EnumSchema<XAmzTargetDeleteVehicle> =
  s.enumOf<XAmzTargetDeleteVehicle>(XAmzTargetDeleteVehicle);
