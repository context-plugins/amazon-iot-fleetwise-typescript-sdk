import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nodeSchema, type Node } from "./node.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateSignalCatalogRequest = {
  /** The name of the signal catalog to create. */
  name: string;
  /** A brief description of the signal catalog. */
  description?: string;
  /**
   * A list of information about nodes, which are a general abstraction of signals. For more
   * information, see the API data type.
   */
  nodes?: Node[];
  /** Metadata that can be used to manage the signal catalog. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSignalCatalogRequestSchema: Schema<CreateSignalCatalogRequest> =
  s.object<CreateSignalCatalogRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      nodes: s.optional(s.array(s.lazy(() => nodeSchema))),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
