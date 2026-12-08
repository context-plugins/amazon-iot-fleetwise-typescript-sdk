import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateSignalCatalog = {
  IoTAutobahnControlPlaneCreateSignalCatalog: "IoTAutobahnControlPlane.CreateSignalCatalog",
} as const;
export type XAmzTargetCreateSignalCatalog =
  | (typeof XAmzTargetCreateSignalCatalog)[keyof typeof XAmzTargetCreateSignalCatalog]
  | (string & {});

export const xAmzTargetCreateSignalCatalogSchema: EnumSchema<XAmzTargetCreateSignalCatalog> =
  s.enumOf<XAmzTargetCreateSignalCatalog>(XAmzTargetCreateSignalCatalog);
