import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { registrationStatusSchema, type RegistrationStatus } from "./registration-status.js";

export type TimestreamRegistrationResponse = {
  /** The name of the Timestream database. */
  timestreamDatabaseName: string;
  /** The name of the Timestream database table. */
  timestreamTableName: string;
  /** The Amazon Resource Name (ARN) of the Timestream database. */
  timestreamDatabaseArn?: string;
  /** The ARN of the Timestream database table. */
  timestreamTableArn?: string;
  /**
   * The status of registering your Amazon Timestream resources. The status can be one of
   * REGISTRATION_SUCCESS, REGISTRATION_PENDING, REGISTRATION_FAILURE.
   */
  registrationStatus: RegistrationStatus;
  /** A message associated with a registration error. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timestreamRegistrationResponseSchema: Schema<TimestreamRegistrationResponse> =
  s.object<TimestreamRegistrationResponse>(
    {
      timestreamDatabaseName: s.string(),
      timestreamTableName: s.string(),
      timestreamDatabaseArn: s.optional(s.string()),
      timestreamTableArn: s.optional(s.string()),
      registrationStatus: registrationStatusSchema,
      errorMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
