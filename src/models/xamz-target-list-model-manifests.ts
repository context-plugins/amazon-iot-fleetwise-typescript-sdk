import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListModelManifests = {
  IoTAutobahnControlPlaneListModelManifests: "IoTAutobahnControlPlane.ListModelManifests",
} as const;
export type XAmzTargetListModelManifests =
  | (typeof XAmzTargetListModelManifests)[keyof typeof XAmzTargetListModelManifests]
  | (string & {});

export const xAmzTargetListModelManifestsSchema: EnumSchema<XAmzTargetListModelManifests> =
  s.enumOf<XAmzTargetListModelManifests>(XAmzTargetListModelManifests);
