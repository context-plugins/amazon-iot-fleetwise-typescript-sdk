import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteSignalCatalog = {
  IoTAutobahnControlPlaneDeleteSignalCatalog: "IoTAutobahnControlPlane.DeleteSignalCatalog",
} as const;
export type XAmzTargetDeleteSignalCatalog =
  | (typeof XAmzTargetDeleteSignalCatalog)[keyof typeof XAmzTargetDeleteSignalCatalog]
  | (string & {});

export const xAmzTargetDeleteSignalCatalogSchema: EnumSchema<XAmzTargetDeleteSignalCatalog> =
  s.enumOf<XAmzTargetDeleteSignalCatalog>(XAmzTargetDeleteSignalCatalog);
