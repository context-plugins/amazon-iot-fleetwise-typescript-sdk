import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateFleetRequest = {
  /** The ID of the fleet to update. */
  fleetId: string;
  /** An updated description of the fleet. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateFleetRequestSchema: Schema<UpdateFleetRequest> = s.object<UpdateFleetRequest>(
  {
    fleetId: s.string(),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
