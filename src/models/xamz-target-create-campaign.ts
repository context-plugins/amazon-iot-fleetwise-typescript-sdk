import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateCampaign = {
  IoTAutobahnControlPlaneCreateCampaign: "IoTAutobahnControlPlane.CreateCampaign",
} as const;
export type XAmzTargetCreateCampaign =
  | (typeof XAmzTargetCreateCampaign)[keyof typeof XAmzTargetCreateCampaign]
  | (string & {});

export const xAmzTargetCreateCampaignSchema: EnumSchema<XAmzTargetCreateCampaign> =
  s.enumOf<XAmzTargetCreateCampaign>(XAmzTargetCreateCampaign);
