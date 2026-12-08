import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateFleetResponse = {
  /** The ID of the updated fleet. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the updated fleet. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateFleetResponseSchema: Schema<UpdateFleetResponse> = s.object<UpdateFleetResponse>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
