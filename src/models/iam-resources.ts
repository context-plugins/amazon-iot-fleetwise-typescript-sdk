import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IamResources = {
  /**
   * The Amazon Resource Name (ARN) of the IAM resource that allows Amazon Web Services IoT
   * FleetWise to send data to Amazon Timestream. For example,
   * arn:aws:iam::123456789012:role/SERVICE-ROLE-ARN.
   */
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iamResourcesSchema: Schema<IamResources> = s.object<IamResources>(
  {
    roleArn: s.string(),
  },
  { additionalProperties: s.json() },
);
