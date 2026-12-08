import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { canDbcDefinitionSchema, type CanDbcDefinition } from "./can-dbc-definition.js";

/** Exactly one member is set. */
export type NetworkFileDefinition = {
  canDbc?: CanDbcDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkFileDefinitionSchema: Schema<NetworkFileDefinition> = s.object<NetworkFileDefinition>(
  {
    canDbc: s.optional(s.lazy(() => canDbcDefinitionSchema)),
  },
  { additionalProperties: s.json() },
);
