import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of encryption. Set to KMS_BASED_ENCRYPTION to use a KMS key that you own and manage. Set
 * to FLEETWISE_DEFAULT_ENCRYPTION to use an Amazon Web Services managed key that is owned by the
 * Amazon Web Services IoT FleetWise service account.
 */
export const EncryptionType = {
  KmsBasedEncryption: "KMS_BASED_ENCRYPTION",
  FleetwiseDefaultEncryption: "FLEETWISE_DEFAULT_ENCRYPTION",
} as const;
export type EncryptionType = (typeof EncryptionType)[keyof typeof EncryptionType] | (string & {});

export const encryptionTypeSchema: EnumSchema<EncryptionType> = s.enumOf<EncryptionType>(EncryptionType);
