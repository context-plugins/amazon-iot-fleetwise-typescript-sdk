import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteFleetResponse = {
  /** The ID of the deleted fleet. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the deleted fleet. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteFleetResponseSchema: Schema<DeleteFleetResponse> = s.object<DeleteFleetResponse>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
