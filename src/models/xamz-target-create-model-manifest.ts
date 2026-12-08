import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateModelManifest = {
  IoTAutobahnControlPlaneCreateModelManifest: "IoTAutobahnControlPlane.CreateModelManifest",
} as const;
export type XAmzTargetCreateModelManifest =
  | (typeof XAmzTargetCreateModelManifest)[keyof typeof XAmzTargetCreateModelManifest]
  | (string & {});

export const xAmzTargetCreateModelManifestSchema: EnumSchema<XAmzTargetCreateModelManifest> =
  s.enumOf<XAmzTargetCreateModelManifest>(XAmzTargetCreateModelManifest);
