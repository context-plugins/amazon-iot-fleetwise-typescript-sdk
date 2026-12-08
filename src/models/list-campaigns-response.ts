import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { campaignSummarySchema, type CampaignSummary } from "./campaign-summary.js";

export type ListCampaignsResponse = {
  /** A summary of information about each campaign. */
  campaignSummaries?: CampaignSummary[];
  /** The token to retrieve the next set of results, or null if there are no more results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCampaignsResponseSchema: Schema<ListCampaignsResponse> = s.object<ListCampaignsResponse>(
  {
    campaignSummaries: s.optional(s.array(s.lazy(() => campaignSummarySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
