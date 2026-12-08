import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateFleet = {
  IoTAutobahnControlPlaneUpdateFleet: "IoTAutobahnControlPlane.UpdateFleet",
} as const;
export type XAmzTargetUpdateFleet =
  | (typeof XAmzTargetUpdateFleet)[keyof typeof XAmzTargetUpdateFleet]
  | (string & {});

export const xAmzTargetUpdateFleetSchema: EnumSchema<XAmzTargetUpdateFleet> =
  s.enumOf<XAmzTargetUpdateFleet>(XAmzTargetUpdateFleet);
