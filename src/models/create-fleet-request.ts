import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateFleetRequest = {
  /** The unique ID of the fleet to create. */
  fleetId: string;
  /** A brief description of the fleet to create. */
  description?: string;
  /** The Amazon Resource Name (ARN) of a signal catalog. */
  signalCatalogArn: string;
  /** Metadata that can be used to manage the fleet. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFleetRequestSchema: Schema<CreateFleetRequest> = s.object<CreateFleetRequest>(
  {
    fleetId: s.string(),
    description: s.optional(s.string()),
    signalCatalogArn: s.string(),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
