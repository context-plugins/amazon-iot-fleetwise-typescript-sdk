import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateStateTemplate = {
  IoTAutobahnControlPlaneUpdateStateTemplate: "IoTAutobahnControlPlane.UpdateStateTemplate",
} as const;
export type XAmzTargetUpdateStateTemplate =
  | (typeof XAmzTargetUpdateStateTemplate)[keyof typeof XAmzTargetUpdateStateTemplate]
  | (string & {});

export const xAmzTargetUpdateStateTemplateSchema: EnumSchema<XAmzTargetUpdateStateTemplate> =
  s.enumOf<XAmzTargetUpdateStateTemplate>(XAmzTargetUpdateStateTemplate);
