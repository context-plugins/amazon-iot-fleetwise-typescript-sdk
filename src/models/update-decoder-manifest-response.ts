import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateDecoderManifestResponse = {
  /** The name of the updated decoder manifest. */
  name: string;
  /** The Amazon Resource Name (ARN) of the updated decoder manifest. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDecoderManifestResponseSchema: Schema<UpdateDecoderManifestResponse> =
  s.object<UpdateDecoderManifestResponse>(
    {
      name: s.string(),
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
