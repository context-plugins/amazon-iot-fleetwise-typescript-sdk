import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type CampaignSummary = {
  /** The Amazon Resource Name (ARN) of a campaign. */
  arn?: string;
  /** The name of a campaign. */
  name?: string;
  /** The description of the campaign. */
  description?: string;
  /** The ARN of the signal catalog associated with the campaign. */
  signalCatalogArn?: string;
  /** The ARN of a vehicle or fleet to which the campaign is deployed. */
  targetArn?: string;
  /**
   * The state of a campaign. The status can be one of the following: CREATING - Amazon Web Services
   * IoT FleetWise is processing your request to create the campaign. WAITING_FOR_APPROVAL - After a
   * campaign is created, it enters the WAITING_FOR_APPROVAL state. To allow Amazon Web Services IoT
   * FleetWise to deploy the campaign to the target vehicle or fleet, use the API operation to
   * approve the campaign. RUNNING - The campaign is active. SUSPENDED - The campaign is suspended.
   * To resume the campaign, use the API operation.
   */
  status?: Status;
  /** The time the campaign was created. */
  creationTime: Date;
  /** The last time the campaign was modified. */
  lastModificationTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const campaignSummarySchema: Schema<CampaignSummary> = s.object<CampaignSummary>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    signalCatalogArn: s.optional(s.string()),
    targetArn: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusSchema)),
    creationTime: s.dateTime(),
    lastModificationTime: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
