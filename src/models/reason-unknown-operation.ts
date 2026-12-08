import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The reason the input failed to satisfy the constraints specified by an Amazon Web Services
 * service.
 */
export const ReasonUnknownOperation = {
  UnknownOperation: "unknownOperation",
  CannotParse: "cannotParse",
  FieldValidationFailed: "fieldValidationFailed",
  Other: "other",
} as const;
export type ReasonUnknownOperation =
  | (typeof ReasonUnknownOperation)[keyof typeof ReasonUnknownOperation]
  | (string & {});

export const reasonUnknownOperationSchema: EnumSchema<ReasonUnknownOperation> =
  s.enumOf<ReasonUnknownOperation>(ReasonUnknownOperation);
