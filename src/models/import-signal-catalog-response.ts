import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportSignalCatalogResponse = {
  /** The name of the imported signal catalog. */
  name: string;
  /** The Amazon Resource Name (ARN) of the imported signal catalog. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importSignalCatalogResponseSchema: Schema<ImportSignalCatalogResponse> =
  s.object<ImportSignalCatalogResponse>(
    {
      name: s.string(),
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
