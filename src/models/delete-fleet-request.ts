import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteFleetRequest = {
  /** The ID of the fleet to delete. */
  fleetId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteFleetRequestSchema: Schema<DeleteFleetRequest> = s.object<DeleteFleetRequest>(
  {
    fleetId: s.string(),
  },
  { additionalProperties: s.json() },
);
