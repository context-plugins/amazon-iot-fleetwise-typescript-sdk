import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSignalCatalogResponse = {
  /** The name of the created signal catalog. */
  name: string;
  /** The ARN of the created signal catalog. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSignalCatalogResponseSchema: Schema<CreateSignalCatalogResponse> =
  s.object<CreateSignalCatalogResponse>(
    {
      name: s.string(),
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
