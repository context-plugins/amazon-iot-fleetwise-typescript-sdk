import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListSignalCatalogNodes = {
  IoTAutobahnControlPlaneListSignalCatalogNodes: "IoTAutobahnControlPlane.ListSignalCatalogNodes",
} as const;
export type XAmzTargetListSignalCatalogNodes =
  | (typeof XAmzTargetListSignalCatalogNodes)[keyof typeof XAmzTargetListSignalCatalogNodes]
  | (string & {});

export const xAmzTargetListSignalCatalogNodesSchema: EnumSchema<XAmzTargetListSignalCatalogNodes> =
  s.enumOf<XAmzTargetListSignalCatalogNodes>(XAmzTargetListSignalCatalogNodes);
