import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteCampaignResponse = {
  /** The name of the deleted campaign. */
  name?: string;
  /**
   * The Amazon Resource Name (ARN) of the deleted campaign. The ARN isn’t returned if a campaign
   * doesn’t exist.
   */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCampaignResponseSchema: Schema<DeleteCampaignResponse> = s.object<DeleteCampaignResponse>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
