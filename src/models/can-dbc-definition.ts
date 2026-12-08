import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CanDbcDefinition = {
  /** Contains information about a network interface. */
  networkInterface: string;
  /**
   * A list of DBC files. You can upload only one DBC file for each network interface and specify up
   * to five (inclusive) files in the list. The DBC file can be a maximum size of 200 MB.
   */
  canDbcFiles: string[];
  /** Pairs every signal specified in your vehicle model with a signal decoder. */
  signalsMap?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const canDbcDefinitionSchema: Schema<CanDbcDefinition> = s.object<CanDbcDefinition>(
  {
    networkInterface: s.string(),
    canDbcFiles: s.array(s.string()),
    signalsMap: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
