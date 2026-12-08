import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of encryption. Choose KMS_BASED_ENCRYPTION to use a KMS key or
 * FLEETWISE_DEFAULT_ENCRYPTION to use an Amazon Web Services managed key.
 */
export const EncryptionTypePutEncryptionConfigurationRequest = {
  KmsBasedEncryption: "KMS_BASED_ENCRYPTION",
  FleetwiseDefaultEncryption: "FLEETWISE_DEFAULT_ENCRYPTION",
} as const;
export type EncryptionTypePutEncryptionConfigurationRequest =
  | (typeof EncryptionTypePutEncryptionConfigurationRequest)[keyof typeof EncryptionTypePutEncryptionConfigurationRequest]
  | (string & {});

export const encryptionTypePutEncryptionConfigurationRequestSchema: EnumSchema<EncryptionTypePutEncryptionConfigurationRequest> =
  s.enumOf<EncryptionTypePutEncryptionConfigurationRequest>(EncryptionTypePutEncryptionConfigurationRequest);
