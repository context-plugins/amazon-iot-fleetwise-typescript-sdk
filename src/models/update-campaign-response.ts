import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusUpdateCampaignResponseSchema,
  type StatusUpdateCampaignResponse,
} from "./status-update-campaign-response.js";

export type UpdateCampaignResponse = {
  /** The Amazon Resource Name (ARN) of the campaign. */
  arn?: string;
  /** The name of the updated campaign. */
  name?: string;
  /**
   * The state of a campaign. The status can be one of: CREATING - Amazon Web Services IoT FleetWise
   * is processing your request to create the campaign. WAITING_FOR_APPROVAL - After you create a
   * campaign, it enters this state. Use the API operation to approve the campaign for deployment to
   * the target vehicle or fleet. RUNNING - The campaign is active. SUSPENDED - The campaign is
   * suspended. To resume the campaign, use the API operation.
   */
  status?: StatusUpdateCampaignResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCampaignResponseSchema: Schema<UpdateCampaignResponse> = s.object<UpdateCampaignResponse>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusUpdateCampaignResponseSchema)),
  },
  { additionalProperties: s.json() },
);
