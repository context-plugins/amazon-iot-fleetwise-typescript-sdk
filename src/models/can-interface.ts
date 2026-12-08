import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CanInterface = {
  /** The unique name of the interface. */
  name: string;
  /** The name of the communication protocol for the interface. */
  protocolName?: string;
  /** The version of the communication protocol for the interface. */
  protocolVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const canInterfaceSchema: Schema<CanInterface> = s.object<CanInterface>(
  {
    name: s.string(),
    protocolName: s.optional(s.string()),
    protocolVersion: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
