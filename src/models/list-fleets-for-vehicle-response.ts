import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListFleetsForVehicleResponse = {
  /** A list of fleet IDs that the vehicle is associated with. */
  fleets?: string[];
  /** The token to retrieve the next set of results, or null if there are no more results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFleetsForVehicleResponseSchema: Schema<ListFleetsForVehicleResponse> =
  s.object<ListFleetsForVehicleResponse>(
    {
      fleets: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
