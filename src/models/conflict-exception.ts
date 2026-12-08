import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConflictException = {
  message: string;
  /** The resource on which there are conflicting operations. */
  resource: string;
  /** The type of resource on which there are conflicting operations.. */
  resourceType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conflictExceptionSchema: Schema<ConflictException> = s.object<ConflictException>(
  {
    message: s.string(),
    resource: s.string(),
    resourceType: s.string(),
  },
  { additionalProperties: s.json() },
);
