import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether to compress signals before transmitting data to Amazon Web Services IoT FleetWise. If OFF
 * is specified, the signals aren't compressed. If it's not specified, SNAPPY is used.
 */
export const CompressionGetCampaignResponse = {
  Off: "OFF",
  Snappy: "SNAPPY",
} as const;
export type CompressionGetCampaignResponse =
  | (typeof CompressionGetCampaignResponse)[keyof typeof CompressionGetCampaignResponse]
  | (string & {});

export const compressionGetCampaignResponseSchema: EnumSchema<CompressionGetCampaignResponse> =
  s.enumOf<CompressionGetCampaignResponse>(CompressionGetCampaignResponse);
