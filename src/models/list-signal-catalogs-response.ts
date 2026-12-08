import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { signalCatalogSummarySchema, type SignalCatalogSummary } from "./signal-catalog-summary.js";

export type ListSignalCatalogsResponse = {
  /** A list of information about each signal catalog. */
  summaries?: SignalCatalogSummary[];
  /** The token to retrieve the next set of results, or null if there are no more results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSignalCatalogsResponseSchema: Schema<ListSignalCatalogsResponse> =
  s.object<ListSignalCatalogsResponse>(
    {
      summaries: s.optional(s.array(s.lazy(() => signalCatalogSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
