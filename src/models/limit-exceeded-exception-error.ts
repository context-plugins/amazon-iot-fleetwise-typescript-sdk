import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LimitExceededExceptionError = {
  message: string;
  /** The identifier of the resource that was exceeded. */
  resourceId: string;
  /** The type of resource that was exceeded. */
  resourceType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const limitExceededExceptionErrorSchema: Schema<LimitExceededExceptionError> =
  s.object<LimitExceededExceptionError>(
    {
      message: s.string(),
      resourceId: s.string(),
      resourceType: s.string(),
    },
    { additionalProperties: s.json() },
  );
