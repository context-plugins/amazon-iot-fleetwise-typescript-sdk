import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsIoTFleetWiseOperationsApi = {
  IoTAutobahnControlPlaneGetEncryptionConfiguration: "IoTAutobahnControlPlane.GetEncryptionConfiguration",
} as const;
export type XAmzTargetAwsIoTFleetWiseOperationsApi =
  | (typeof XAmzTargetAwsIoTFleetWiseOperationsApi)[keyof typeof XAmzTargetAwsIoTFleetWiseOperationsApi]
  | (string & {});

export const xAmzTargetAwsIoTFleetWiseOperationsApiSchema: EnumSchema<XAmzTargetAwsIoTFleetWiseOperationsApi> =
  s.enumOf<XAmzTargetAwsIoTFleetWiseOperationsApi>(XAmzTargetAwsIoTFleetWiseOperationsApi);
