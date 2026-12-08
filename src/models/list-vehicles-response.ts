import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vehicleSummarySchema, type VehicleSummary } from "./vehicle-summary.js";

export type ListVehiclesResponse = {
  /** A list of vehicles and information about them. */
  vehicleSummaries?: VehicleSummary[];
  /** The token to retrieve the next set of results, or null if there are no more results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listVehiclesResponseSchema: Schema<ListVehiclesResponse> = s.object<ListVehiclesResponse>(
  {
    vehicleSummaries: s.optional(s.array(s.lazy(() => vehicleSummarySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
