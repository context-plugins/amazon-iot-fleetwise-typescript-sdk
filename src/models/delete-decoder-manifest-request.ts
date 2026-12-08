import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDecoderManifestRequest = {
  /** The name of the decoder manifest to delete. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDecoderManifestRequestSchema: Schema<DeleteDecoderManifestRequest> =
  s.object<DeleteDecoderManifestRequest>(
    {
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
