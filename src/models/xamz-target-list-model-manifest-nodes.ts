import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListModelManifestNodes = {
  IoTAutobahnControlPlaneListModelManifestNodes: "IoTAutobahnControlPlane.ListModelManifestNodes",
} as const;
export type XAmzTargetListModelManifestNodes =
  | (typeof XAmzTargetListModelManifestNodes)[keyof typeof XAmzTargetListModelManifestNodes]
  | (string & {});

export const xAmzTargetListModelManifestNodesSchema: EnumSchema<XAmzTargetListModelManifestNodes> =
  s.enumOf<XAmzTargetListModelManifestNodes>(XAmzTargetListModelManifestNodes);
