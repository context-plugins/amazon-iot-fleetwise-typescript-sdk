import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetFleetRequest = {
  /** The ID of the fleet to retrieve information about. */
  fleetId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFleetRequestSchema: Schema<GetFleetRequest> = s.object<GetFleetRequest>(
  {
    fleetId: s.string(),
  },
  { additionalProperties: s.json() },
);
