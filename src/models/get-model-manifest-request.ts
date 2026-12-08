import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetModelManifestRequest = {
  /** The name of the vehicle model to retrieve information about. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getModelManifestRequestSchema: Schema<GetModelManifestRequest> =
  s.object<GetModelManifestRequest>(
    {
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
