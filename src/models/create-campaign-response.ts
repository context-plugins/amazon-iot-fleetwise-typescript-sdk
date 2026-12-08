import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateCampaignResponse = {
  /** The name of the created campaign. */
  name?: string;
  /** The ARN of the created campaign. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCampaignResponseSchema: Schema<CreateCampaignResponse> = s.object<CreateCampaignResponse>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
