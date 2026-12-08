import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateModelManifestResponse = {
  /** The name of the updated vehicle model. */
  name: string;
  /** The Amazon Resource Name (ARN) of the updated vehicle model. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateModelManifestResponseSchema: Schema<UpdateModelManifestResponse> =
  s.object<UpdateModelManifestResponse>(
    {
      name: s.string(),
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
