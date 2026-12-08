import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetVehicleStatus = {
  IoTAutobahnControlPlaneGetVehicleStatus: "IoTAutobahnControlPlane.GetVehicleStatus",
} as const;
export type XAmzTargetGetVehicleStatus =
  | (typeof XAmzTargetGetVehicleStatus)[keyof typeof XAmzTargetGetVehicleStatus]
  | (string & {});

export const xAmzTargetGetVehicleStatusSchema: EnumSchema<XAmzTargetGetVehicleStatus> =
  s.enumOf<XAmzTargetGetVehicleStatus>(XAmzTargetGetVehicleStatus);
