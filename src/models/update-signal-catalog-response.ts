import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateSignalCatalogResponse = {
  /** The name of the updated signal catalog. */
  name: string;
  /** The ARN of the updated signal catalog. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSignalCatalogResponseSchema: Schema<UpdateSignalCatalogResponse> =
  s.object<UpdateSignalCatalogResponse>(
    {
      name: s.string(),
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
