import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listResponseScopeListVehiclesRequestSchema,
  type ListResponseScopeListVehiclesRequest,
} from "./list-response-scope-list-vehicles-request.js";

export type ListVehiclesRequest = {
  /**
   * The Amazon Resource Name (ARN) of a vehicle model (model manifest). You can use this optional
   * parameter to list only the vehicles created from a certain vehicle model.
   */
  modelManifestArn?: string;
  /**
   * The fully qualified names of the attributes. You can use this optional parameter to list the
   * vehicles containing all the attributes in the request. For example, attributeNames could be
   * "Vehicle.Body.Engine.Type, Vehicle.Color" and the corresponding attributeValues could be "1.3 L
   * R2, Blue" . In this case, the API will filter vehicles with an attribute name
   * Vehicle.Body.Engine.Type that contains a value of 1.3 L R2 AND an attribute name Vehicle.Color
   * that contains a value of "Blue". A request must contain unique values for the attributeNames
   * filter and the matching number of attributeValues fil
   */
  attributeNames?: string[];
  /**
   * Static information about a vehicle attribute value in string format. You can use this optional
   * parameter in conjunction with attributeNames to list the vehicles containing all the
   * attributeValues corresponding to the attributeNames filter. For example, attributeValues could
   * be "1.3 L R2, Blue" and the corresponding attributeNames filter could be
   * "Vehicle.Body.Engine.Type, Vehicle.Color". In this case, the API will filter vehicles with
   * attribute name Vehicle.Body.Engine.Type that contains a value of 1.3 L R2 AND an attribute name
   * Vehicle.Color that contains a value of "Blue". A request must con
   */
  attributeValues?: string[];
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
   * vehicle name, Amazon Resource Name (ARN), creation time, and last modification time.
   */
  listResponseScope?: ListResponseScopeListVehiclesRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listVehiclesRequestSchema: Schema<ListVehiclesRequest> = s.object<ListVehiclesRequest>(
  {
    modelManifestArn: s.optional(s.string()),
    attributeNames: s.optional(s.array(s.string())),
    attributeValues: s.optional(s.array(s.string())),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    listResponseScope: s.optional(s.lazy(() => listResponseScopeListVehiclesRequestSchema)),
  },
  { additionalProperties: s.json() },
);
