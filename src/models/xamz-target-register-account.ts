import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRegisterAccount = {
  IoTAutobahnControlPlaneRegisterAccount: "IoTAutobahnControlPlane.RegisterAccount",
} as const;
export type XAmzTargetRegisterAccount =
  | (typeof XAmzTargetRegisterAccount)[keyof typeof XAmzTargetRegisterAccount]
  | (string & {});

export const xAmzTargetRegisterAccountSchema: EnumSchema<XAmzTargetRegisterAccount> =
  s.enumOf<XAmzTargetRegisterAccount>(XAmzTargetRegisterAccount);
