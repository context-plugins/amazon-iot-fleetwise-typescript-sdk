import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { updateVehicleErrorSchema, type UpdateVehicleError } from "./update-vehicle-error.js";
import {
  updateVehicleResponseItemSchema,
  type UpdateVehicleResponseItem,
} from "./update-vehicle-response-item.js";

export type BatchUpdateVehicleResponse = {
  /**
   * A list of information about the batch of updated vehicles. This list contains only unique IDs
   * for the vehicles that were updated.
   */
  vehicles?: UpdateVehicleResponseItem[];
  /**
   * A list of information about errors returned while updating a batch of vehicles, or, if there
   * aren't any errors, an empty list.
   */
  errors?: UpdateVehicleError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateVehicleResponseSchema: Schema<BatchUpdateVehicleResponse> =
  s.object<BatchUpdateVehicleResponse>(
    {
      vehicles: s.optional(s.array(s.lazy(() => updateVehicleResponseItemSchema))),
      errors: s.optional(s.array(s.lazy(() => updateVehicleErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
