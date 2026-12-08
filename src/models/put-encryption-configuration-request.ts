import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  encryptionTypePutEncryptionConfigurationRequestSchema,
  type EncryptionTypePutEncryptionConfigurationRequest,
} from "./encryption-type-put-encryption-configuration-request.js";

export type PutEncryptionConfigurationRequest = {
  /** The ID of the KMS key that is used for encryption. */
  kmsKeyId?: string;
  /**
   * The type of encryption. Choose KMS_BASED_ENCRYPTION to use a KMS key or
   * FLEETWISE_DEFAULT_ENCRYPTION to use an Amazon Web Services managed key.
   */
  encryptionType: EncryptionTypePutEncryptionConfigurationRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putEncryptionConfigurationRequestSchema: Schema<PutEncryptionConfigurationRequest> =
  s.object<PutEncryptionConfigurationRequest>(
    {
      kmsKeyId: s.optional(s.string()),
      encryptionType: encryptionTypePutEncryptionConfigurationRequestSchema,
    },
    { additionalProperties: s.json() },
  );
