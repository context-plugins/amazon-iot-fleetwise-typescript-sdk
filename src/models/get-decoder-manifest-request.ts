import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDecoderManifestRequest = {
  /** The name of the decoder manifest to retrieve information about. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDecoderManifestRequestSchema: Schema<GetDecoderManifestRequest> =
  s.object<GetDecoderManifestRequest>(
    {
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
