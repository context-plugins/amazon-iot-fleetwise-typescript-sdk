import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { signalNodeTypeSchema, type SignalNodeType } from "./signal-node-type.js";

export type ListSignalCatalogNodesRequest = {
  /** The name of the signal catalog to list information about. */
  name: string;
  /**
   * A pagination token for the next set of results. If the results of a search are large, only a
   * portion of the results are returned, and a nextToken pagination token is returned in the
   * response. To retrieve the next set of results, reissue the search request and include the
   * returned token. When all results have been returned, the response does not contain a pagination
   * token value.
   */
  nextToken?: string;
  /** The maximum number of items to return, between 1 and 100, inclusive. */
  maxResults?: number;
  /** The type of node in the signal catalog. */
  signalNodeType?: SignalNodeType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSignalCatalogNodesRequestSchema: Schema<ListSignalCatalogNodesRequest> =
  s.object<ListSignalCatalogNodesRequest>(
    {
      name: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      signalNodeType: s.optional(s.lazy(() => signalNodeTypeSchema)),
    },
    { additionalProperties: s.json() },
  );
