import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LimitExceededException = {
  message: string;
  /** The identifier of the resource that was exceeded. */
  resourceId: string;
  /** The type of resource that was exceeded. */
  resourceType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const limitExceededExceptionSchema: Schema<LimitExceededException> = s.object<LimitExceededException>(
  {
    message: s.string(),
    resourceId: s.string(),
    resourceType: s.string(),
  },
  { additionalProperties: s.json() },
);
