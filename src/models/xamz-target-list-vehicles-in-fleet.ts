import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListVehiclesInFleet = {
  IoTAutobahnControlPlaneListVehiclesInFleet: "IoTAutobahnControlPlane.ListVehiclesInFleet",
} as const;
export type XAmzTargetListVehiclesInFleet =
  | (typeof XAmzTargetListVehiclesInFleet)[keyof typeof XAmzTargetListVehiclesInFleet]
  | (string & {});

export const xAmzTargetListVehiclesInFleetSchema: EnumSchema<XAmzTargetListVehiclesInFleet> =
  s.enumOf<XAmzTargetListVehiclesInFleet>(XAmzTargetListVehiclesInFleet);
