import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nodeSchema, type Node } from "./node.js";

export type UpdateSignalCatalogRequest = {
  /** The name of the signal catalog to update. */
  name: string;
  /** A brief description of the signal catalog to update. */
  description?: string;
  /** A list of information about nodes to add to the signal catalog. */
  nodesToAdd?: Node[];
  /** A list of information about nodes to update in the signal catalog. */
  nodesToUpdate?: Node[];
  /** A list of fullyQualifiedName of nodes to remove from the signal catalog. */
  nodesToRemove?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSignalCatalogRequestSchema: Schema<UpdateSignalCatalogRequest> =
  s.object<UpdateSignalCatalogRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      nodesToAdd: s.optional(s.array(s.lazy(() => nodeSchema))),
      nodesToUpdate: s.optional(s.array(s.lazy(() => nodeSchema))),
      nodesToRemove: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
