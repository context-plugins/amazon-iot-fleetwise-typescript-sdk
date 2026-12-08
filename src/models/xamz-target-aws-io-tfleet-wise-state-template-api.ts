import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsIoTFleetWiseStateTemplateApi = {
  IoTAutobahnControlPlaneCreateStateTemplate: "IoTAutobahnControlPlane.CreateStateTemplate",
} as const;
export type XAmzTargetAwsIoTFleetWiseStateTemplateApi =
  | (typeof XAmzTargetAwsIoTFleetWiseStateTemplateApi)[keyof typeof XAmzTargetAwsIoTFleetWiseStateTemplateApi]
  | (string & {});

export const xAmzTargetAwsIoTFleetWiseStateTemplateApiSchema: EnumSchema<XAmzTargetAwsIoTFleetWiseStateTemplateApi> =
  s.enumOf<XAmzTargetAwsIoTFleetWiseStateTemplateApi>(XAmzTargetAwsIoTFleetWiseStateTemplateApi);
