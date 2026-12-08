import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteDecoderManifest = {
  IoTAutobahnControlPlaneDeleteDecoderManifest: "IoTAutobahnControlPlane.DeleteDecoderManifest",
} as const;
export type XAmzTargetDeleteDecoderManifest =
  | (typeof XAmzTargetDeleteDecoderManifest)[keyof typeof XAmzTargetDeleteDecoderManifest]
  | (string & {});

export const xAmzTargetDeleteDecoderManifestSchema: EnumSchema<XAmzTargetDeleteDecoderManifest> =
  s.enumOf<XAmzTargetDeleteDecoderManifest>(XAmzTargetDeleteDecoderManifest);
