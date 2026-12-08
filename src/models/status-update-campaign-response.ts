import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of a campaign. The status can be one of: CREATING - Amazon Web Services IoT FleetWise
 * is processing your request to create the campaign. WAITING_FOR_APPROVAL - After you create a
 * campaign, it enters this state. Use the API operation to approve the campaign for deployment to
 * the target vehicle or fleet. RUNNING - The campaign is active. SUSPENDED - The campaign is
 * suspended. To resume the campaign, use the API operation.
 */
export const StatusUpdateCampaignResponse = {
  Creating: "CREATING",
  WaitingForApproval: "WAITING_FOR_APPROVAL",
  Running: "RUNNING",
  Suspended: "SUSPENDED",
} as const;
export type StatusUpdateCampaignResponse =
  | (typeof StatusUpdateCampaignResponse)[keyof typeof StatusUpdateCampaignResponse]
  | (string & {});

export const statusUpdateCampaignResponseSchema: EnumSchema<StatusUpdateCampaignResponse> =
  s.enumOf<StatusUpdateCampaignResponse>(StatusUpdateCampaignResponse);
