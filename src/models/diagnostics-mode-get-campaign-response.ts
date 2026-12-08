import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Option for a vehicle to send diagnostic trouble codes to Amazon Web Services IoT FleetWise. */
export const DiagnosticsModeGetCampaignResponse = {
  Off: "OFF",
  SendActiveDtcs: "SEND_ACTIVE_DTCS",
} as const;
export type DiagnosticsModeGetCampaignResponse =
  | (typeof DiagnosticsModeGetCampaignResponse)[keyof typeof DiagnosticsModeGetCampaignResponse]
  | (string & {});

export const diagnosticsModeGetCampaignResponseSchema: EnumSchema<DiagnosticsModeGetCampaignResponse> =
  s.enumOf<DiagnosticsModeGetCampaignResponse>(DiagnosticsModeGetCampaignResponse);
