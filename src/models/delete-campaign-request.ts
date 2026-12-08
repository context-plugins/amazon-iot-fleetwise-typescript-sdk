import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteCampaignRequest = {
  /** The name of the campaign to delete. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCampaignRequestSchema: Schema<DeleteCampaignRequest> = s.object<DeleteCampaignRequest>(
  {
    name: s.string(),
  },
  { additionalProperties: s.json() },
);
