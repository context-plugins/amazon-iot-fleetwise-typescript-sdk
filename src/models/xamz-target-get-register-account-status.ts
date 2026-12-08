import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRegisterAccountStatus = {
  IoTAutobahnControlPlaneGetRegisterAccountStatus: "IoTAutobahnControlPlane.GetRegisterAccountStatus",
} as const;
export type XAmzTargetGetRegisterAccountStatus =
  | (typeof XAmzTargetGetRegisterAccountStatus)[keyof typeof XAmzTargetGetRegisterAccountStatus]
  | (string & {});

export const xAmzTargetGetRegisterAccountStatusSchema: EnumSchema<XAmzTargetGetRegisterAccountStatus> =
  s.enumOf<XAmzTargetGetRegisterAccountStatus>(XAmzTargetGetRegisterAccountStatus);
