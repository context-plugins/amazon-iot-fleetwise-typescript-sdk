import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteModelManifest = {
  IoTAutobahnControlPlaneDeleteModelManifest: "IoTAutobahnControlPlane.DeleteModelManifest",
} as const;
export type XAmzTargetDeleteModelManifest =
  | (typeof XAmzTargetDeleteModelManifest)[keyof typeof XAmzTargetDeleteModelManifest]
  | (string & {});

export const xAmzTargetDeleteModelManifestSchema: EnumSchema<XAmzTargetDeleteModelManifest> =
  s.enumOf<XAmzTargetDeleteModelManifest>(XAmzTargetDeleteModelManifest);
