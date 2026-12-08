import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateTemplateSummarySchema, type StateTemplateSummary } from "./state-template-summary.js";

export type ListStateTemplatesResponse = {
  /** A list of information about each state template. */
  summaries?: StateTemplateSummary[];
  /** The token to retrieve the next set of results, or null if there are no more results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStateTemplatesResponseSchema: Schema<ListStateTemplatesResponse> =
  s.object<ListStateTemplatesResponse>(
    {
      summaries: s.optional(s.array(s.lazy(() => stateTemplateSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
