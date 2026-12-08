import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportDecoderManifestResponse = {
  /** The name of the imported decoder manifest. */
  name: string;
  /** The Amazon Resource Name (ARN) of the decoder manifest that was imported. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importDecoderManifestResponseSchema: Schema<ImportDecoderManifestResponse> =
  s.object<ImportDecoderManifestResponse>(
    {
      name: s.string(),
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
