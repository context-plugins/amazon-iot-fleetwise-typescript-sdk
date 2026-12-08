import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listResponseScopeListDecoderManifestsRequestSchema,
  type ListResponseScopeListDecoderManifestsRequest,
} from "./list-response-scope-list-decoder-manifests-request.js";

export type ListDecoderManifestsRequest = {
  /**
   * The Amazon Resource Name (ARN) of a vehicle model (model manifest) associated with the decoder
   * manifest.
   */
  modelManifestArn?: string;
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
   * decoder manifest name, Amazon Resource Name (ARN), creation time, and last modification time.
   */
  listResponseScope?: ListResponseScopeListDecoderManifestsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDecoderManifestsRequestSchema: Schema<ListDecoderManifestsRequest> =
  s.object<ListDecoderManifestsRequest>(
    {
      modelManifestArn: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      listResponseScope: s.optional(s.lazy(() => listResponseScopeListDecoderManifestsRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
