import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListVehicles = {
  IoTAutobahnControlPlaneListVehicles: "IoTAutobahnControlPlane.ListVehicles",
} as const;
export type XAmzTargetListVehicles =
  | (typeof XAmzTargetListVehicles)[keyof typeof XAmzTargetListVehicles]
  | (string & {});

export const xAmzTargetListVehiclesSchema: EnumSchema<XAmzTargetListVehicles> =
  s.enumOf<XAmzTargetListVehicles>(XAmzTargetListVehicles);
