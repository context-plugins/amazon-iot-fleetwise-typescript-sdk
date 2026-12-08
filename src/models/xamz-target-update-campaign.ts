import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateCampaign = {
  IoTAutobahnControlPlaneUpdateCampaign: "IoTAutobahnControlPlane.UpdateCampaign",
} as const;
export type XAmzTargetUpdateCampaign =
  | (typeof XAmzTargetUpdateCampaign)[keyof typeof XAmzTargetUpdateCampaign]
  | (string & {});

export const xAmzTargetUpdateCampaignSchema: EnumSchema<XAmzTargetUpdateCampaign> =
  s.enumOf<XAmzTargetUpdateCampaign>(XAmzTargetUpdateCampaign);
