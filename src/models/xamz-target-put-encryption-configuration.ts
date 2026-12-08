import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutEncryptionConfiguration = {
  IoTAutobahnControlPlanePutEncryptionConfiguration: "IoTAutobahnControlPlane.PutEncryptionConfiguration",
} as const;
export type XAmzTargetPutEncryptionConfiguration =
  | (typeof XAmzTargetPutEncryptionConfiguration)[keyof typeof XAmzTargetPutEncryptionConfiguration]
  | (string & {});

export const xAmzTargetPutEncryptionConfigurationSchema: EnumSchema<XAmzTargetPutEncryptionConfiguration> =
  s.enumOf<XAmzTargetPutEncryptionConfiguration>(XAmzTargetPutEncryptionConfiguration);
