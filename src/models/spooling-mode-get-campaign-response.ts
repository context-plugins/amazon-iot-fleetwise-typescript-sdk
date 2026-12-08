import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether to store collected data after a vehicle lost a connection with the cloud. After a
 * connection is re-established, the data is automatically forwarded to Amazon Web Services IoT
 * FleetWise.
 */
export const SpoolingModeGetCampaignResponse = {
  Off: "OFF",
  ToDisk: "TO_DISK",
} as const;
export type SpoolingModeGetCampaignResponse =
  | (typeof SpoolingModeGetCampaignResponse)[keyof typeof SpoolingModeGetCampaignResponse]
  | (string & {});

export const spoolingModeGetCampaignResponseSchema: EnumSchema<SpoolingModeGetCampaignResponse> =
  s.enumOf<SpoolingModeGetCampaignResponse>(SpoolingModeGetCampaignResponse);
