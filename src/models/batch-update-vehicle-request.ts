import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  updateVehicleRequestItemSchema,
  type UpdateVehicleRequestItem,
} from "./update-vehicle-request-item.js";

export type BatchUpdateVehicleRequest = {
  /**
   * A list of information about the vehicles to update. For more information, see the API data
   * type.
   */
  vehicles: UpdateVehicleRequestItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateVehicleRequestSchema: Schema<BatchUpdateVehicleRequest> =
  s.object<BatchUpdateVehicleRequest>(
    {
      vehicles: s.array(s.lazy(() => updateVehicleRequestItemSchema)),
    },
    { additionalProperties: s.json() },
  );
