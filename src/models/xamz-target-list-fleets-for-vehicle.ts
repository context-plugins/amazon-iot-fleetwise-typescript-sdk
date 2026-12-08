import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListFleetsForVehicle = {
  IoTAutobahnControlPlaneListFleetsForVehicle: "IoTAutobahnControlPlane.ListFleetsForVehicle",
} as const;
export type XAmzTargetListFleetsForVehicle =
  | (typeof XAmzTargetListFleetsForVehicle)[keyof typeof XAmzTargetListFleetsForVehicle]
  | (string & {});

export const xAmzTargetListFleetsForVehicleSchema: EnumSchema<XAmzTargetListFleetsForVehicle> =
  s.enumOf<XAmzTargetListFleetsForVehicle>(XAmzTargetListFleetsForVehicle);
