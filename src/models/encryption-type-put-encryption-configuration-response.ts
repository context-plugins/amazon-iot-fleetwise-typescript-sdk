import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of encryption. Set to KMS_BASED_ENCRYPTION to use an KMS key that you own and manage.
 * Set to FLEETWISE_DEFAULT_ENCRYPTION to use an Amazon Web Services managed key that is owned by
 * the Amazon Web Services IoT FleetWise service account.
 */
export const EncryptionTypePutEncryptionConfigurationResponse = {
  KmsBasedEncryption: "KMS_BASED_ENCRYPTION",
  FleetwiseDefaultEncryption: "FLEETWISE_DEFAULT_ENCRYPTION",
} as const;
export type EncryptionTypePutEncryptionConfigurationResponse =
  | (typeof EncryptionTypePutEncryptionConfigurationResponse)[keyof typeof EncryptionTypePutEncryptionConfigurationResponse]
  | (string & {});

export const encryptionTypePutEncryptionConfigurationResponseSchema: EnumSchema<EncryptionTypePutEncryptionConfigurationResponse> =
  s.enumOf<EncryptionTypePutEncryptionConfigurationResponse>(
    EncryptionTypePutEncryptionConfigurationResponse,
  );
