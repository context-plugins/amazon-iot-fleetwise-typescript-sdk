import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteCampaign = {
  IoTAutobahnControlPlaneDeleteCampaign: "IoTAutobahnControlPlane.DeleteCampaign",
} as const;
export type XAmzTargetDeleteCampaign =
  | (typeof XAmzTargetDeleteCampaign)[keyof typeof XAmzTargetDeleteCampaign]
  | (string & {});

export const xAmzTargetDeleteCampaignSchema: EnumSchema<XAmzTargetDeleteCampaign> =
  s.enumOf<XAmzTargetDeleteCampaign>(XAmzTargetDeleteCampaign);
