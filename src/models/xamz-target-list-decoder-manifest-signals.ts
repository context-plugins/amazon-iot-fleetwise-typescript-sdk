import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListDecoderManifestSignals = {
  IoTAutobahnControlPlaneListDecoderManifestSignals: "IoTAutobahnControlPlane.ListDecoderManifestSignals",
} as const;
export type XAmzTargetListDecoderManifestSignals =
  | (typeof XAmzTargetListDecoderManifestSignals)[keyof typeof XAmzTargetListDecoderManifestSignals]
  | (string & {});

export const xAmzTargetListDecoderManifestSignalsSchema: EnumSchema<XAmzTargetListDecoderManifestSignals> =
  s.enumOf<XAmzTargetListDecoderManifestSignals>(XAmzTargetListDecoderManifestSignals);
