import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListCampaigns = {
  IoTAutobahnControlPlaneListCampaigns: "IoTAutobahnControlPlane.ListCampaigns",
} as const;
export type XAmzTargetListCampaigns =
  | (typeof XAmzTargetListCampaigns)[keyof typeof XAmzTargetListCampaigns]
  | (string & {});

export const xAmzTargetListCampaignsSchema: EnumSchema<XAmzTargetListCampaigns> =
  s.enumOf<XAmzTargetListCampaigns>(XAmzTargetListCampaigns);
