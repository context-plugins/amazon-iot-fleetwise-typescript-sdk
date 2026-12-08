import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDecoderManifest = {
  IoTAutobahnControlPlaneGetDecoderManifest: "IoTAutobahnControlPlane.GetDecoderManifest",
} as const;
export type XAmzTargetGetDecoderManifest =
  | (typeof XAmzTargetGetDecoderManifest)[keyof typeof XAmzTargetGetDecoderManifest]
  | (string & {});

export const xAmzTargetGetDecoderManifestSchema: EnumSchema<XAmzTargetGetDecoderManifest> =
  s.enumOf<XAmzTargetGetDecoderManifest>(XAmzTargetGetDecoderManifest);
