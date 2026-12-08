import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteModelManifestRequest = {
  /** The name of the model manifest to delete. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteModelManifestRequestSchema: Schema<DeleteModelManifestRequest> =
  s.object<DeleteModelManifestRequest>(
    {
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
