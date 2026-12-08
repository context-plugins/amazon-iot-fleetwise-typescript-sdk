import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateModelManifest = {
  IoTAutobahnControlPlaneUpdateModelManifest: "IoTAutobahnControlPlane.UpdateModelManifest",
} as const;
export type XAmzTargetUpdateModelManifest =
  | (typeof XAmzTargetUpdateModelManifest)[keyof typeof XAmzTargetUpdateModelManifest]
  | (string & {});

export const xAmzTargetUpdateModelManifestSchema: EnumSchema<XAmzTargetUpdateModelManifest> =
  s.enumOf<XAmzTargetUpdateModelManifest>(XAmzTargetUpdateModelManifest);
