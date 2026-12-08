import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fleetSummarySchema, type FleetSummary } from "./fleet-summary.js";

export type ListFleetsResponse = {
  /** A list of information for each fleet. */
  fleetSummaries?: FleetSummary[];
  /** The token to retrieve the next set of results, or null if there are no more results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFleetsResponseSchema: Schema<ListFleetsResponse> = s.object<ListFleetsResponse>(
  {
    fleetSummaries: s.optional(s.array(s.lazy(() => fleetSummarySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
