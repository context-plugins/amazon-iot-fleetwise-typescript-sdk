import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateFleetResponse = {
  /** The ID of the created fleet. */
  id: string;
  /** The ARN of the created fleet. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFleetResponseSchema: Schema<CreateFleetResponse> = s.object<CreateFleetResponse>(
  {
    id: s.string(),
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
