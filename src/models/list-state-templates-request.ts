import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listResponseScopeAwsIoTFleetWiseStateTemplateApiSchema,
  type ListResponseScopeAwsIoTFleetWiseStateTemplateApi,
} from "./list-response-scope-aws-io-tfleet-wise-state-template-api.js";

export type ListStateTemplatesRequest = {
  /** The token to retrieve the next set of results, or null if there are no more results. */
  nextToken?: string;
  /** The maximum number of items to return, between 1 and 100, inclusive. */
  maxResults?: number;
  /**
   * When you set the listResponseScope parameter to METADATA_ONLY, the list response includes:
   * state template ID, Amazon Resource Name (ARN), creation time, and last modification time.
   */
  listResponseScope?: ListResponseScopeAwsIoTFleetWiseStateTemplateApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStateTemplatesRequestSchema: Schema<ListStateTemplatesRequest> =
  s.object<ListStateTemplatesRequest>(
    {
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      listResponseScope: s.optional(s.lazy(() => listResponseScopeAwsIoTFleetWiseStateTemplateApiSchema)),
    },
    { additionalProperties: s.json() },
  );
