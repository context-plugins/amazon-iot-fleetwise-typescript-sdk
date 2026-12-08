import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConflictExceptionError = {
  message: string;
  /** The resource on which there are conflicting operations. */
  resource: string;
  /** The type of resource on which there are conflicting operations.. */
  resourceType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conflictExceptionErrorSchema: Schema<ConflictExceptionError> = s.object<ConflictExceptionError>(
  {
    message: s.string(),
    resource: s.string(),
    resourceType: s.string(),
  },
  { additionalProperties: s.json() },
);
