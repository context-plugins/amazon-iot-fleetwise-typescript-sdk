import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteModelManifestResponse = {
  /** The name of the deleted model manifest. */
  name: string;
  /** The Amazon Resource Name (ARN) of the deleted model manifest. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteModelManifestResponseSchema: Schema<DeleteModelManifestResponse> =
  s.object<DeleteModelManifestResponse>(
    {
      name: s.string(),
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
