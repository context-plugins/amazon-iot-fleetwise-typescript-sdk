import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionStatusSchema, type EncryptionStatus } from "./encryption-status.js";
import {
  encryptionTypePutEncryptionConfigurationResponseSchema,
  type EncryptionTypePutEncryptionConfigurationResponse,
} from "./encryption-type-put-encryption-configuration-response.js";

export type PutEncryptionConfigurationResponse = {
  /** The ID of the KMS key that is used for encryption. */
  kmsKeyId?: string;
  /** The encryption status. */
  encryptionStatus: EncryptionStatus;
  /**
   * The type of encryption. Set to KMS_BASED_ENCRYPTION to use an KMS key that you own and manage.
   * Set to FLEETWISE_DEFAULT_ENCRYPTION to use an Amazon Web Services managed key that is owned by
   * the Amazon Web Services IoT FleetWise service account.
   */
  encryptionType: EncryptionTypePutEncryptionConfigurationResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putEncryptionConfigurationResponseSchema: Schema<PutEncryptionConfigurationResponse> =
  s.object<PutEncryptionConfigurationResponse>(
    {
      kmsKeyId: s.optional(s.string()),
      encryptionStatus: encryptionStatusSchema,
      encryptionType: encryptionTypePutEncryptionConfigurationResponseSchema,
    },
    { additionalProperties: s.json() },
  );
