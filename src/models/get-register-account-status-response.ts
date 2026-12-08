import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountStatusSchema, type AccountStatus } from "./account-status.js";
import { iamRegistrationResponseSchema, type IamRegistrationResponse } from "./iam-registration-response.js";
import {
  timestreamRegistrationResponseSchema,
  type TimestreamRegistrationResponse,
} from "./timestream-registration-response.js";

export type GetRegisterAccountStatusResponse = {
  /** The unique ID of the Amazon Web Services account, provided at account creation. */
  customerAccountId: string;
  /**
   * The status of registering your account and resources. The status can be one of:
   * REGISTRATION_SUCCESS - The Amazon Web Services resource is successfully registered.
   * REGISTRATION_PENDING - Amazon Web Services IoT FleetWise is processing the registration
   * request. This process takes approximately five minutes to complete. REGISTRATION_FAILURE -
   * Amazon Web Services IoT FleetWise can't register the AWS resource. Try again later.
   */
  accountStatus: AccountStatus;
  timestreamRegistrationResponse?: TimestreamRegistrationResponse;
  iamRegistrationResponse: IamRegistrationResponse;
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

export const getRegisterAccountStatusResponseSchema: Schema<GetRegisterAccountStatusResponse> =
  s.object<GetRegisterAccountStatusResponse>(
    {
      customerAccountId: s.string(),
      accountStatus: accountStatusSchema,
      timestreamRegistrationResponse: s.optional(s.lazy(() => timestreamRegistrationResponseSchema)),
      iamRegistrationResponse: iamRegistrationResponseSchema,
      creationTime: s.dateTime(),
      lastModificationTime: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
