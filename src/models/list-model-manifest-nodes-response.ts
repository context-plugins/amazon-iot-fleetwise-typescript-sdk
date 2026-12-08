import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nodeSchema, type Node } from "./node.js";

export type ListModelManifestNodesResponse = {
  /** A list of information about nodes. */
  nodes?: Node[];
  /** The token to retrieve the next set of results, or null if there are no more results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listModelManifestNodesResponseSchema: Schema<ListModelManifestNodesResponse> =
  s.object<ListModelManifestNodesResponse>(
    {
      nodes: s.optional(s.array(s.lazy(() => nodeSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
