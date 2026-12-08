import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetModelManifest = {
  IoTAutobahnControlPlaneGetModelManifest: "IoTAutobahnControlPlane.GetModelManifest",
} as const;
export type XAmzTargetGetModelManifest =
  | (typeof XAmzTargetGetModelManifest)[keyof typeof XAmzTargetGetModelManifest]
  | (string & {});

export const xAmzTargetGetModelManifestSchema: EnumSchema<XAmzTargetGetModelManifest> =
  s.enumOf<XAmzTargetGetModelManifest>(XAmzTargetGetModelManifest);
