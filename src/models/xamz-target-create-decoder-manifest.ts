import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateDecoderManifest = {
  IoTAutobahnControlPlaneCreateDecoderManifest: "IoTAutobahnControlPlane.CreateDecoderManifest",
} as const;
export type XAmzTargetCreateDecoderManifest =
  | (typeof XAmzTargetCreateDecoderManifest)[keyof typeof XAmzTargetCreateDecoderManifest]
  | (string & {});

export const xAmzTargetCreateDecoderManifestSchema: EnumSchema<XAmzTargetCreateDecoderManifest> =
  s.enumOf<XAmzTargetCreateDecoderManifest>(XAmzTargetCreateDecoderManifest);
