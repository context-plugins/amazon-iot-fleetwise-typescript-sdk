import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetImportDecoderManifest = {
  IoTAutobahnControlPlaneImportDecoderManifest: "IoTAutobahnControlPlane.ImportDecoderManifest",
} as const;
export type XAmzTargetImportDecoderManifest =
  | (typeof XAmzTargetImportDecoderManifest)[keyof typeof XAmzTargetImportDecoderManifest]
  | (string & {});

export const xAmzTargetImportDecoderManifestSchema: EnumSchema<XAmzTargetImportDecoderManifest> =
  s.enumOf<XAmzTargetImportDecoderManifest>(XAmzTargetImportDecoderManifest);
