import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteVehicleResponse = {
  /** The ID of the deleted vehicle. */
  vehicleName: string;
  /** The Amazon Resource Name (ARN) of the deleted vehicle. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteVehicleResponseSchema: Schema<DeleteVehicleResponse> = s.object<DeleteVehicleResponse>(
  {
    vehicleName: s.string(),
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
