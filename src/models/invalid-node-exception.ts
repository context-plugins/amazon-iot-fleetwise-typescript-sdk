import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nodeSchema, type Node } from "./node.js";

export type InvalidNodeException = {
  /** The specified node type isn't valid. */
  invalidNodes?: Node[];
  /** The reason the node validation failed. */
  reason?: string;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidNodeExceptionSchema: Schema<InvalidNodeException> = s.object<InvalidNodeException>(
  {
    invalidNodes: s.optional(s.array(s.lazy(() => nodeSchema))),
    reason: s.optional(s.string()),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
