import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetVehicle = {
  IoTAutobahnControlPlaneGetVehicle: "IoTAutobahnControlPlane.GetVehicle",
} as const;
export type XAmzTargetGetVehicle =
  | (typeof XAmzTargetGetVehicle)[keyof typeof XAmzTargetGetVehicle]
  | (string & {});

export const xAmzTargetGetVehicleSchema: EnumSchema<XAmzTargetGetVehicle> =
  s.enumOf<XAmzTargetGetVehicle>(XAmzTargetGetVehicle);
