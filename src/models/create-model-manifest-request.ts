import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateModelManifestRequest = {
  /** The name of the vehicle model to create. */
  name: string;
  /** A brief description of the vehicle model. */
  description?: string;
  /** A list of nodes, which are a general abstraction of signals. */
  nodes: string[];
  /** The Amazon Resource Name (ARN) of a signal catalog. */
  signalCatalogArn: string;
  /** Metadata that can be used to manage the vehicle model. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createModelManifestRequestSchema: Schema<CreateModelManifestRequest> =
  s.object<CreateModelManifestRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      nodes: s.array(s.string()),
      signalCatalogArn: s.string(),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
