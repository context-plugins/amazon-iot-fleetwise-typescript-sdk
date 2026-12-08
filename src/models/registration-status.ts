import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of registering your Amazon Timestream resources. The status can be one of
 * REGISTRATION_SUCCESS, REGISTRATION_PENDING, REGISTRATION_FAILURE.
 */
export const RegistrationStatus = {
  RegistrationPending: "REGISTRATION_PENDING",
  RegistrationSuccess: "REGISTRATION_SUCCESS",
  RegistrationFailure: "REGISTRATION_FAILURE",
} as const;
export type RegistrationStatus = (typeof RegistrationStatus)[keyof typeof RegistrationStatus] | (string & {});

export const registrationStatusSchema: EnumSchema<RegistrationStatus> =
  s.enumOf<RegistrationStatus>(RegistrationStatus);
