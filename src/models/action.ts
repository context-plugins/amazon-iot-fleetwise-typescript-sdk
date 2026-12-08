import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies how to update a campaign. The action can be one of the following: APPROVE - To approve
 * delivering a data collection scheme to vehicles. SUSPEND - To suspend collecting signal data. The
 * campaign is deleted from vehicles and all vehicles in the suspended campaign will stop sending
 * data. RESUME - To reactivate the SUSPEND campaign. The campaign is redeployed to all vehicles and
 * the vehicles will resume sending data. UPDATE - To update a campaign.
 */
export const Action = {
  Approve: "APPROVE",
  Suspend: "SUSPEND",
  Resume: "RESUME",
  Update: "UPDATE",
} as const;
export type Action = (typeof Action)[keyof typeof Action] | (string & {});

export const actionSchema: EnumSchema<Action> = s.enumOf<Action>(Action);
