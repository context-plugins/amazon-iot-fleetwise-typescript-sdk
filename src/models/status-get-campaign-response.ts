import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the campaign. The status can be one of: CREATING, WAITING_FOR_APPROVAL, RUNNING, and
 * SUSPENDED.
 */
export const StatusGetCampaignResponse = {
  Creating: "CREATING",
  WaitingForApproval: "WAITING_FOR_APPROVAL",
  Running: "RUNNING",
  Suspended: "SUSPENDED",
} as const;
export type StatusGetCampaignResponse =
  | (typeof StatusGetCampaignResponse)[keyof typeof StatusGetCampaignResponse]
  | (string & {});

export const statusGetCampaignResponseSchema: EnumSchema<StatusGetCampaignResponse> =
  s.enumOf<StatusGetCampaignResponse>(StatusGetCampaignResponse);
