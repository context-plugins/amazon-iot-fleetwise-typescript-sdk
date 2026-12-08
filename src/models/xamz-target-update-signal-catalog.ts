import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateSignalCatalog = {
  IoTAutobahnControlPlaneUpdateSignalCatalog: "IoTAutobahnControlPlane.UpdateSignalCatalog",
} as const;
export type XAmzTargetUpdateSignalCatalog =
  | (typeof XAmzTargetUpdateSignalCatalog)[keyof typeof XAmzTargetUpdateSignalCatalog]
  | (string & {});

export const xAmzTargetUpdateSignalCatalogSchema: EnumSchema<XAmzTargetUpdateSignalCatalog> =
  s.enumOf<XAmzTargetUpdateSignalCatalog>(XAmzTargetUpdateSignalCatalog);
