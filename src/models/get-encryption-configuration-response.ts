import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionStatusSchema, type EncryptionStatus } from "./encryption-status.js";
import { encryptionTypeSchema, type EncryptionType } from "./encryption-type.js";

export type GetEncryptionConfigurationResponse = {
  /** The ID of the KMS key that is used for encryption. */
  kmsKeyId?: string;
  /** The encryption status. */
  encryptionStatus: EncryptionStatus;
  /**
   * The type of encryption. Set to KMS_BASED_ENCRYPTION to use a KMS key that you own and manage.
   * Set to FLEETWISE_DEFAULT_ENCRYPTION to use an Amazon Web Services managed key that is owned by
   * the Amazon Web Services IoT FleetWise service account.
   */
  encryptionType: EncryptionType;
  /**
   * The error message that describes why encryption settings couldn't be configured, if applicable.
   */
  errorMessage?: string;
  /**
   * The time when encryption was configured in seconds since epoch (January 1, 1970 at midnight UTC
   * time).
   */
  creationTime?: Date;
  /**
   * The time when encryption was last updated in seconds since epoch (January 1, 1970 at midnight
   * UTC time).
   */
  lastModificationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEncryptionConfigurationResponseSchema: Schema<GetEncryptionConfigurationResponse> =
  s.object<GetEncryptionConfigurationResponse>(
    {
      kmsKeyId: s.optional(s.string()),
      encryptionStatus: encryptionStatusSchema,
      encryptionType: encryptionTypeSchema,
      errorMessage: s.optional(s.string()),
      creationTime: s.optional(s.dateTime()),
      lastModificationTime: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
