import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NodeCounts = {
  /** The total number of nodes in a vehicle network. */
  totalNodes?: number;
  /** The total number of nodes in a vehicle network that represent branches. */
  totalBranches?: number;
  /** The total number of nodes in a vehicle network that represent sensors. */
  totalSensors?: number;
  /** The total number of nodes in a vehicle network that represent attributes. */
  totalAttributes?: number;
  /** The total number of nodes in a vehicle network that represent actuators. */
  totalActuators?: number;
  /** The total structure for the node. */
  totalStructs?: number;
  /** The total properties for the node. */
  totalProperties?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nodeCountsSchema: Schema<NodeCounts> = s.object<NodeCounts>(
  {
    totalNodes: s.optional(s.int()),
    totalBranches: s.optional(s.int()),
    totalSensors: s.optional(s.int()),
    totalAttributes: s.optional(s.int()),
    totalActuators: s.optional(s.int()),
    totalStructs: s.optional(s.int()),
    totalProperties: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
