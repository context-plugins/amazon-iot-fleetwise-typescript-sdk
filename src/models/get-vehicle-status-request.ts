import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetVehicleStatusRequest = {
  /**
   * A pagination token for the next set of results. If the results of a search are large, only a
   * portion of the results are returned, and a nextToken pagination token is returned in the
   * response. To retrieve the next set of results, reissue the search request and include the
   * returned token. When all results have been returned, the response does not contain a pagination
   * token value. This parameter is only supported for resources of type CAMPAIGN.
   */
  nextToken?: string;
  /**
   * The maximum number of items to return, between 1 and 100, inclusive. This parameter is only
   * supported for resources of type CAMPAIGN.
   */
  maxResults?: number;
  /** The ID of the vehicle to retrieve information about. */
  vehicleName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getVehicleStatusRequestSchema: Schema<GetVehicleStatusRequest> =
  s.object<GetVehicleStatusRequest>(
    {
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      vehicleName: s.string(),
    },
    { additionalProperties: s.json() },
  );
