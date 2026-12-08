import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";

export type UpdateCampaignRequest = {
  /** The name of the campaign to update. */
  name: string;
  /** The description of the campaign. */
  description?: string;
  /** A list of vehicle attributes to associate with a signal. Default: An empty array */
  dataExtraDimensions?: string[];
  /**
   * Specifies how to update a campaign. The action can be one of the following: APPROVE - To
   * approve delivering a data collection scheme to vehicles. SUSPEND - To suspend collecting signal
   * data. The campaign is deleted from vehicles and all vehicles in the suspended campaign will
   * stop sending data. RESUME - To reactivate the SUSPEND campaign. The campaign is redeployed to
   * all vehicles and the vehicles will resume sending data. UPDATE - To update a campaign.
   */
  action: Action;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCampaignRequestSchema: Schema<UpdateCampaignRequest> = s.object<UpdateCampaignRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    dataExtraDimensions: s.optional(s.array(s.string())),
    action: actionSchema,
  },
  { additionalProperties: s.json() },
);
