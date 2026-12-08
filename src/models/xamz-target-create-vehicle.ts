import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateVehicle = {
  IoTAutobahnControlPlaneCreateVehicle: "IoTAutobahnControlPlane.CreateVehicle",
} as const;
export type XAmzTargetCreateVehicle =
  | (typeof XAmzTargetCreateVehicle)[keyof typeof XAmzTargetCreateVehicle]
  | (string & {});

export const xAmzTargetCreateVehicleSchema: EnumSchema<XAmzTargetCreateVehicle> =
  s.enumOf<XAmzTargetCreateVehicle>(XAmzTargetCreateVehicle);
