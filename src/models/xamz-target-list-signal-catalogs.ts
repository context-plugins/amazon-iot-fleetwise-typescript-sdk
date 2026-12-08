import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListSignalCatalogs = {
  IoTAutobahnControlPlaneListSignalCatalogs: "IoTAutobahnControlPlane.ListSignalCatalogs",
} as const;
export type XAmzTargetListSignalCatalogs =
  | (typeof XAmzTargetListSignalCatalogs)[keyof typeof XAmzTargetListSignalCatalogs]
  | (string & {});

export const xAmzTargetListSignalCatalogsSchema: EnumSchema<XAmzTargetListSignalCatalogs> =
  s.enumOf<XAmzTargetListSignalCatalogs>(XAmzTargetListSignalCatalogs);
