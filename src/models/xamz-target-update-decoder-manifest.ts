import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateDecoderManifest = {
  IoTAutobahnControlPlaneUpdateDecoderManifest: "IoTAutobahnControlPlane.UpdateDecoderManifest",
} as const;
export type XAmzTargetUpdateDecoderManifest =
  | (typeof XAmzTargetUpdateDecoderManifest)[keyof typeof XAmzTargetUpdateDecoderManifest]
  | (string & {});

export const xAmzTargetUpdateDecoderManifestSchema: EnumSchema<XAmzTargetUpdateDecoderManifest> =
  s.enumOf<XAmzTargetUpdateDecoderManifest>(XAmzTargetUpdateDecoderManifest);
