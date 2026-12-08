import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetImportSignalCatalog = {
  IoTAutobahnControlPlaneImportSignalCatalog: "IoTAutobahnControlPlane.ImportSignalCatalog",
} as const;
export type XAmzTargetImportSignalCatalog =
  | (typeof XAmzTargetImportSignalCatalog)[keyof typeof XAmzTargetImportSignalCatalog]
  | (string & {});

export const xAmzTargetImportSignalCatalogSchema: EnumSchema<XAmzTargetImportSignalCatalog> =
  s.enumOf<XAmzTargetImportSignalCatalog>(XAmzTargetImportSignalCatalog);
