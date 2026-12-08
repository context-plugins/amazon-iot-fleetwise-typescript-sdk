import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listResponseScopeSchema, type ListResponseScope } from "./list-response-scope.js";

export type ListCampaignsRequest = {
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
   * An optional parameter to filter the results by the status of each created campaign in your
   * account. The status can be one of: CREATING, WAITING_FOR_APPROVAL, RUNNING, or SUSPENDED.
   */
  status?: string;
  /**
   * When you set the listResponseScope parameter to METADATA_ONLY, the list response includes:
   * campaign name, Amazon Resource Name (ARN), creation time, and last modification time.
   */
  listResponseScope?: ListResponseScope;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCampaignsRequestSchema: Schema<ListCampaignsRequest> = s.object<ListCampaignsRequest>(
  {
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    status: s.optional(s.string()),
    listResponseScope: s.optional(s.lazy(() => listResponseScopeSchema)),
  },
  { additionalProperties: s.json() },
);
