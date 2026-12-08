import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteSignalCatalogRequest = {
  /** The name of the signal catalog to delete. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSignalCatalogRequestSchema: Schema<DeleteSignalCatalogRequest> =
  s.object<DeleteSignalCatalogRequest>(
    {
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
