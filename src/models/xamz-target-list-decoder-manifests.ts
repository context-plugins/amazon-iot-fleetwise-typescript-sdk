import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListDecoderManifests = {
  IoTAutobahnControlPlaneListDecoderManifests: "IoTAutobahnControlPlane.ListDecoderManifests",
} as const;
export type XAmzTargetListDecoderManifests =
  | (typeof XAmzTargetListDecoderManifests)[keyof typeof XAmzTargetListDecoderManifests]
  | (string & {});

export const xAmzTargetListDecoderManifestsSchema: EnumSchema<XAmzTargetListDecoderManifests> =
  s.enumOf<XAmzTargetListDecoderManifests>(XAmzTargetListDecoderManifests);
