import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteStateTemplate = {
  IoTAutobahnControlPlaneDeleteStateTemplate: "IoTAutobahnControlPlane.DeleteStateTemplate",
} as const;
export type XAmzTargetDeleteStateTemplate =
  | (typeof XAmzTargetDeleteStateTemplate)[keyof typeof XAmzTargetDeleteStateTemplate]
  | (string & {});

export const xAmzTargetDeleteStateTemplateSchema: EnumSchema<XAmzTargetDeleteStateTemplate> =
  s.enumOf<XAmzTargetDeleteStateTemplate>(XAmzTargetDeleteStateTemplate);
