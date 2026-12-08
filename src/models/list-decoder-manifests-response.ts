import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { decoderManifestSummarySchema, type DecoderManifestSummary } from "./decoder-manifest-summary.js";

export type ListDecoderManifestsResponse = {
  /** A list of information about each decoder manifest. */
  summaries?: DecoderManifestSummary[];
  /** The token to retrieve the next set of results, or null if there are no more results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDecoderManifestsResponseSchema: Schema<ListDecoderManifestsResponse> =
  s.object<ListDecoderManifestsResponse>(
    {
      summaries: s.optional(s.array(s.lazy(() => decoderManifestSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
