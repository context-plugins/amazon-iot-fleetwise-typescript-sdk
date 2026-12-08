import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusDraftSchema, type StatusDraft } from "./status-draft.js";

export type UpdateModelManifestRequest = {
  /** The name of the vehicle model to update. */
  name: string;
  /** A brief description of the vehicle model. */
  description?: string;
  /**
   * A list of fullyQualifiedName of nodes, which are a general abstraction of signals, to add to
   * the vehicle model.
   */
  nodesToAdd?: string[];
  /**
   * A list of fullyQualifiedName of nodes, which are a general abstraction of signals, to remove
   * from the vehicle model.
   */
  nodesToRemove?: string[];
  /**
   * The state of the vehicle model. If the status is ACTIVE, the vehicle model can't be edited. If
   * the status is DRAFT, you can edit the vehicle model.
   */
  status?: StatusDraft;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateModelManifestRequestSchema: Schema<UpdateModelManifestRequest> =
  s.object<UpdateModelManifestRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      nodesToAdd: s.optional(s.array(s.string())),
      nodesToRemove: s.optional(s.array(s.string())),
      status: s.optional(s.lazy(() => statusDraftSchema)),
    },
    { additionalProperties: s.json() },
  );
