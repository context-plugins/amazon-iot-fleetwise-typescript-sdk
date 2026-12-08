import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of registering your account and resources. The status can be one of:
 * REGISTRATION_SUCCESS - The Amazon Web Services resource is successfully registered.
 * REGISTRATION_PENDING - Amazon Web Services IoT FleetWise is processing the registration request.
 * This process takes approximately five minutes to complete. REGISTRATION_FAILURE - Amazon Web
 * Services IoT FleetWise can't register the AWS resource. Try again later.
 */
export const AccountStatus = {
  RegistrationPending: "REGISTRATION_PENDING",
  RegistrationSuccess: "REGISTRATION_SUCCESS",
  RegistrationFailure: "REGISTRATION_FAILURE",
} as const;
export type AccountStatus = (typeof AccountStatus)[keyof typeof AccountStatus] | (string & {});

export const accountStatusSchema: EnumSchema<AccountStatus> = s.enumOf<AccountStatus>(AccountStatus);
