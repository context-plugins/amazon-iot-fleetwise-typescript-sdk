import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The encryption status. */
export const EncryptionStatus = {
  Pending: "PENDING",
  Success: "SUCCESS",
  Failure: "FAILURE",
} as const;
export type EncryptionStatus = (typeof EncryptionStatus)[keyof typeof EncryptionStatus] | (string & {});

export const encryptionStatusSchema: EnumSchema<EncryptionStatus> =
  s.enumOf<EncryptionStatus>(EncryptionStatus);
