import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetSignalCatalog = {
  IoTAutobahnControlPlaneGetSignalCatalog: "IoTAutobahnControlPlane.GetSignalCatalog",
} as const;
export type XAmzTargetGetSignalCatalog =
  | (typeof XAmzTargetGetSignalCatalog)[keyof typeof XAmzTargetGetSignalCatalog]
  | (string & {});

export const xAmzTargetGetSignalCatalogSchema: EnumSchema<XAmzTargetGetSignalCatalog> =
  s.enumOf<XAmzTargetGetSignalCatalog>(XAmzTargetGetSignalCatalog);
