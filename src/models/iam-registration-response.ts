import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  registrationStatusIamRegistrationResponseSchema,
  type RegistrationStatusIamRegistrationResponse,
} from "./registration-status-iam-registration-response.js";

export type IamRegistrationResponse = {
  /** The Amazon Resource Name (ARN) of the IAM role to register. */
  roleArn: string;
  /**
   * The status of registering your IAM resource. The status can be one of REGISTRATION_SUCCESS,
   * REGISTRATION_PENDING, REGISTRATION_FAILURE.
   */
  registrationStatus: RegistrationStatusIamRegistrationResponse;
  /** A message associated with a registration error. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iamRegistrationResponseSchema: Schema<IamRegistrationResponse> =
  s.object<IamRegistrationResponse>(
    {
      roleArn: s.string(),
      registrationStatus: registrationStatusIamRegistrationResponseSchema,
      errorMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
