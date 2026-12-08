import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteStateTemplateResponse = {
  /** The name of the state template. */
  name?: string;
  /** The Amazon Resource Name (ARN) of the state template. */
  arn?: string;
  /** The unique ID of the state template. */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteStateTemplateResponseSchema: Schema<DeleteStateTemplateResponse> =
  s.object<DeleteStateTemplateResponse>(
    {
      name: s.optional(s.string()),
      arn: s.optional(s.string()),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
