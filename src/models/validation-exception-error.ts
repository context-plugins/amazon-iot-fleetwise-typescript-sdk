import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonUnknownOperationSchema, type ReasonUnknownOperation } from "./reason-unknown-operation.js";
import {
  validationExceptionFieldSchema,
  type ValidationExceptionField,
} from "./validation-exception-field.js";

export type ValidationExceptionError = {
  message: string;
  /**
   * The reason the input failed to satisfy the constraints specified by an Amazon Web Services
   * service.
   */
  reason?: ReasonUnknownOperation;
  /**
   * The list of fields that fail to satisfy the constraints specified by an Amazon Web Services
   * service.
   */
  fieldList?: ValidationExceptionField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationExceptionErrorSchema: Schema<ValidationExceptionError> =
  s.object<ValidationExceptionError>(
    {
      message: s.string(),
      reason: s.optional(s.lazy(() => reasonUnknownOperationSchema)),
      fieldList: s.optional(s.array(s.lazy(() => validationExceptionFieldSchema))),
    },
    { additionalProperties: s.json() },
  );
