import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of a campaign. The status can be one of the following: CREATING - Amazon Web Services
 * IoT FleetWise is processing your request to create the campaign. WAITING_FOR_APPROVAL - After a
 * campaign is created, it enters the WAITING_FOR_APPROVAL state. To allow Amazon Web Services IoT
 * FleetWise to deploy the campaign to the target vehicle or fleet, use the API operation to approve
 * the campaign. RUNNING - The campaign is active. SUSPENDED - The campaign is suspended. To resume
 * the campaign, use the API operation.
 */
export const Status = {
  Creating: "CREATING",
  WaitingForApproval: "WAITING_FOR_APPROVAL",
  Running: "RUNNING",
  Suspended: "SUSPENDED",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
