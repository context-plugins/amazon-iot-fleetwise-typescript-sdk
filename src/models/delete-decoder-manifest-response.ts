import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDecoderManifestResponse = {
  /** The name of the deleted decoder manifest. */
  name: string;
  /** The Amazon Resource Name (ARN) of the deleted decoder manifest. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDecoderManifestResponseSchema: Schema<DeleteDecoderManifestResponse> =
  s.object<DeleteDecoderManifestResponse>(
    {
      name: s.string(),
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
