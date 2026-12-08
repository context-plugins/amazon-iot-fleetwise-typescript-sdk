import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createVehicleRequestItemSchema,
  type CreateVehicleRequestItem,
} from "./create-vehicle-request-item.js";

export type BatchCreateVehicleRequest = {
  /**
   * A list of information about each vehicle to create. For more information, see the API data
   * type.
   */
  vehicles: CreateVehicleRequestItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateVehicleRequestSchema: Schema<BatchCreateVehicleRequest> =
  s.object<BatchCreateVehicleRequest>(
    {
      vehicles: s.array(s.lazy(() => createVehicleRequestItemSchema)),
    },
    { additionalProperties: s.json() },
  );
