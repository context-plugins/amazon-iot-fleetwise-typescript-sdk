import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of registering your Amazon Web Services account, IAM role, and Timestream resources.
 */
export const RegisterAccountStatus = {
  RegistrationPending: "REGISTRATION_PENDING",
  RegistrationSuccess: "REGISTRATION_SUCCESS",
  RegistrationFailure: "REGISTRATION_FAILURE",
} as const;
export type RegisterAccountStatus =
  | (typeof RegisterAccountStatus)[keyof typeof RegisterAccountStatus]
  | (string & {});

export const registerAccountStatusSchema: EnumSchema<RegisterAccountStatus> =
  s.enumOf<RegisterAccountStatus>(RegisterAccountStatus);
