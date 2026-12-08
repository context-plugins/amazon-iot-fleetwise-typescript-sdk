import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateFleet = {
  IoTAutobahnControlPlaneCreateFleet: "IoTAutobahnControlPlane.CreateFleet",
} as const;
export type XAmzTargetCreateFleet =
  | (typeof XAmzTargetCreateFleet)[keyof typeof XAmzTargetCreateFleet]
  | (string & {});

export const xAmzTargetCreateFleetSchema: EnumSchema<XAmzTargetCreateFleet> =
  s.enumOf<XAmzTargetCreateFleet>(XAmzTargetCreateFleet);
