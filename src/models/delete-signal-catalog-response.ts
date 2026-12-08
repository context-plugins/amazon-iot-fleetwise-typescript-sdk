import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteSignalCatalogResponse = {
  /** The name of the deleted signal catalog. */
  name: string;
  /** The Amazon Resource Name (ARN) of the deleted signal catalog. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSignalCatalogResponseSchema: Schema<DeleteSignalCatalogResponse> =
  s.object<DeleteSignalCatalogResponse>(
    {
      name: s.string(),
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
