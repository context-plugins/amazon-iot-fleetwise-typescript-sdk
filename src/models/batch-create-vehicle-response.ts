import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { createVehicleErrorSchema, type CreateVehicleError } from "./create-vehicle-error.js";
import {
  createVehicleResponseItemSchema,
  type CreateVehicleResponseItem,
} from "./create-vehicle-response-item.js";

export type BatchCreateVehicleResponse = {
  /**
   * A list of information about a batch of created vehicles. For more information, see the API data
   * type.
   */
  vehicles?: CreateVehicleResponseItem[];
  /** A list of information about creation errors, or an empty list if there aren't any errors. */
  errors?: CreateVehicleError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateVehicleResponseSchema: Schema<BatchCreateVehicleResponse> =
  s.object<BatchCreateVehicleResponse>(
    {
      vehicles: s.optional(s.array(s.lazy(() => createVehicleResponseItemSchema))),
      errors: s.optional(s.array(s.lazy(() => createVehicleErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
