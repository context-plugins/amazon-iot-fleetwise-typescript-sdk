import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { iamResourcesSchema, type IamResources } from "./iam-resources.js";
import { registerAccountStatusSchema, type RegisterAccountStatus } from "./register-account-status.js";
import { timestreamResourcesSchema, type TimestreamResources } from "./timestream-resources.js";

export type RegisterAccountResponse = {
  /**
   * The status of registering your Amazon Web Services account, IAM role, and Timestream resources.
   */
  registerAccountStatus: RegisterAccountStatus;
  timestreamResources?: TimestreamResources;
  iamResources: IamResources;
  /**
   * The time the account was registered, in seconds since epoch (January 1, 1970 at midnight UTC
   * time).
   */
  creationTime: Date;
  /**
   * The time this registration was last updated, in seconds since epoch (January 1, 1970 at
   * midnight UTC time).
   */
  lastModificationTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerAccountResponseSchema: Schema<RegisterAccountResponse> =
  s.object<RegisterAccountResponse>(
    {
      registerAccountStatus: registerAccountStatusSchema,
      timestreamResources: s.optional(s.lazy(() => timestreamResourcesSchema)),
      iamResources: iamResourcesSchema,
      creationTime: s.dateTime(),
      lastModificationTime: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
