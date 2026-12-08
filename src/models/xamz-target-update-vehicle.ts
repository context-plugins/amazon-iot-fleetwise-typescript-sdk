import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateVehicle = {
  IoTAutobahnControlPlaneUpdateVehicle: "IoTAutobahnControlPlane.UpdateVehicle",
} as const;
export type XAmzTargetUpdateVehicle =
  | (typeof XAmzTargetUpdateVehicle)[keyof typeof XAmzTargetUpdateVehicle]
  | (string & {});

export const xAmzTargetUpdateVehicleSchema: EnumSchema<XAmzTargetUpdateVehicle> =
  s.enumOf<XAmzTargetUpdateVehicle>(XAmzTargetUpdateVehicle);
