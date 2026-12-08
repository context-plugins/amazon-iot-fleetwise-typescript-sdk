import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetStateTemplate = {
  IoTAutobahnControlPlaneGetStateTemplate: "IoTAutobahnControlPlane.GetStateTemplate",
} as const;
export type XAmzTargetGetStateTemplate =
  | (typeof XAmzTargetGetStateTemplate)[keyof typeof XAmzTargetGetStateTemplate]
  | (string & {});

export const xAmzTargetGetStateTemplateSchema: EnumSchema<XAmzTargetGetStateTemplate> =
  s.enumOf<XAmzTargetGetStateTemplate>(XAmzTargetGetStateTemplate);
