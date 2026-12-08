import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListDecoderManifestNetworkInterfaces = {
  IoTAutobahnControlPlaneListDecoderManifestNetworkInterfaces:
    "IoTAutobahnControlPlane.ListDecoderManifestNetworkInterfaces",
} as const;
export type XAmzTargetListDecoderManifestNetworkInterfaces =
  | (typeof XAmzTargetListDecoderManifestNetworkInterfaces)[keyof typeof XAmzTargetListDecoderManifestNetworkInterfaces]
  | (string & {});

export const xAmzTargetListDecoderManifestNetworkInterfacesSchema: EnumSchema<XAmzTargetListDecoderManifestNetworkInterfaces> =
  s.enumOf<XAmzTargetListDecoderManifestNetworkInterfaces>(XAmzTargetListDecoderManifestNetworkInterfaces);
