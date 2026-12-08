import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listResponseScopeListModelManifestsRequestSchema,
  type ListResponseScopeListModelManifestsRequest,
} from "./list-response-scope-list-model-manifests-request.js";

export type ListModelManifestsRequest = {
  /**
   * The ARN of a signal catalog. If you specify a signal catalog, only the vehicle models
   * associated with it are returned.
   */
  signalCatalogArn?: string;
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
  /**
   * When you set the listResponseScope parameter to METADATA_ONLY, the list response includes:
   * model manifest name, Amazon Resource Name (ARN), creation time, and last modification time.
   */
  listResponseScope?: ListResponseScopeListModelManifestsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listModelManifestsRequestSchema: Schema<ListModelManifestsRequest> =
  s.object<ListModelManifestsRequest>(
    {
      signalCatalogArn: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      listResponseScope: s.optional(s.lazy(() => listResponseScopeListModelManifestsRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
