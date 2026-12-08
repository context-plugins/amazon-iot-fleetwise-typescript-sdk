import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of registering your IAM resource. The status can be one of REGISTRATION_SUCCESS,
 * REGISTRATION_PENDING, REGISTRATION_FAILURE.
 */
export const RegistrationStatusIamRegistrationResponse = {
  RegistrationPending: "REGISTRATION_PENDING",
  RegistrationSuccess: "REGISTRATION_SUCCESS",
  RegistrationFailure: "REGISTRATION_FAILURE",
} as const;
export type RegistrationStatusIamRegistrationResponse =
  | (typeof RegistrationStatusIamRegistrationResponse)[keyof typeof RegistrationStatusIamRegistrationResponse]
  | (string & {});

export const registrationStatusIamRegistrationResponseSchema: EnumSchema<RegistrationStatusIamRegistrationResponse> =
  s.enumOf<RegistrationStatusIamRegistrationResponse>(RegistrationStatusIamRegistrationResponse);
