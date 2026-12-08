import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListStateTemplates = {
  IoTAutobahnControlPlaneListStateTemplates: "IoTAutobahnControlPlane.ListStateTemplates",
} as const;
export type XAmzTargetListStateTemplates =
  | (typeof XAmzTargetListStateTemplates)[keyof typeof XAmzTargetListStateTemplates]
  | (string & {});

export const xAmzTargetListStateTemplatesSchema: EnumSchema<XAmzTargetListStateTemplates> =
  s.enumOf<XAmzTargetListStateTemplates>(XAmzTargetListStateTemplates);
