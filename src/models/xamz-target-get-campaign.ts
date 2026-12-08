import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetCampaign = {
  IoTAutobahnControlPlaneGetCampaign: "IoTAutobahnControlPlane.GetCampaign",
} as const;
export type XAmzTargetGetCampaign =
  | (typeof XAmzTargetGetCampaign)[keyof typeof XAmzTargetGetCampaign]
  | (string & {});

export const xAmzTargetGetCampaignSchema: EnumSchema<XAmzTargetGetCampaign> =
  s.enumOf<XAmzTargetGetCampaign>(XAmzTargetGetCampaign);
