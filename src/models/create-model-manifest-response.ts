import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateModelManifestResponse = {
  /** The name of the created vehicle model. */
  name: string;
  /** The ARN of the created vehicle model. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createModelManifestResponseSchema: Schema<CreateModelManifestResponse> =
  s.object<CreateModelManifestResponse>(
    {
      name: s.string(),
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
