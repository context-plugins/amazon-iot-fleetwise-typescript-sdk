import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetFleet = {
  IoTAutobahnControlPlaneGetFleet: "IoTAutobahnControlPlane.GetFleet",
} as const;
export type XAmzTargetGetFleet = (typeof XAmzTargetGetFleet)[keyof typeof XAmzTargetGetFleet] | (string & {});

export const xAmzTargetGetFleetSchema: EnumSchema<XAmzTargetGetFleet> =
  s.enumOf<XAmzTargetGetFleet>(XAmzTargetGetFleet);
