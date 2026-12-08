import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vehicleStatusSchema, type VehicleStatus } from "./vehicle-status.js";

export type GetVehicleStatusResponse = {
  /** Lists information about the state of the vehicle with deployed campaigns. */
  campaigns?: VehicleStatus[];
  /** The token to retrieve the next set of results, or null if there are no more results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getVehicleStatusResponseSchema: Schema<GetVehicleStatusResponse> =
  s.object<GetVehicleStatusResponse>(
    {
      campaigns: s.optional(s.array(s.lazy(() => vehicleStatusSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
