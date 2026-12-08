import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateDecoderManifestResponse = {
  /** The name of the created decoder manifest. */
  name: string;
  /** The ARN of the created decoder manifest. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDecoderManifestResponseSchema: Schema<CreateDecoderManifestResponse> =
  s.object<CreateDecoderManifestResponse>(
    {
      name: s.string(),
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
