import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formattedVssSchema, type FormattedVss } from "./formatted-vss.js";
import { tagSchema, type Tag } from "./tag.js";

export type ImportSignalCatalogRequest = {
  /** The name of the signal catalog to import. */
  name: string;
  /** A brief description of the signal catalog. */
  description?: string;
  /** Exactly one member is set. */
  vss?: FormattedVss;
  /** Metadata that can be used to manage the signal catalog. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importSignalCatalogRequestSchema: Schema<ImportSignalCatalogRequest> =
  s.object<ImportSignalCatalogRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      vss: s.optional(s.lazy(() => formattedVssSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
