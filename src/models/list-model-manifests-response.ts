import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelManifestSummarySchema, type ModelManifestSummary } from "./model-manifest-summary.js";

export type ListModelManifestsResponse = {
  /** A list of information about vehicle models. */
  summaries?: ModelManifestSummary[];
  /** The token to retrieve the next set of results, or null if there are no more results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listModelManifestsResponseSchema: Schema<ListModelManifestsResponse> =
  s.object<ListModelManifestsResponse>(
    {
      summaries: s.optional(s.array(s.lazy(() => modelManifestSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
