import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusDraftSchema, type StatusDraft } from "./status-draft.js";

export type ModelManifestSummary = {
  /** The name of the vehicle model. */
  name?: string;
  /** The Amazon Resource Name (ARN) of the vehicle model. */
  arn?: string;
  /** The ARN of the signal catalog associated with the vehicle model. */
  signalCatalogArn?: string;
  /** A brief description of the vehicle model. */
  description?: string;
  /**
   * The state of the vehicle model. If the status is ACTIVE, the vehicle model can't be edited. If
   * the status is DRAFT, you can edit the vehicle model.
   */
  status?: StatusDraft;
  /**
   * The time the vehicle model was created, in seconds since epoch (January 1, 1970 at midnight UTC
   * time).
   */
  creationTime: Date;
  /**
   * The time the vehicle model was last updated, in seconds since epoch (January 1, 1970 at
   * midnight UTC time).
   */
  lastModificationTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelManifestSummarySchema: Schema<ModelManifestSummary> = s.object<ModelManifestSummary>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    signalCatalogArn: s.optional(s.string()),
    description: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusDraftSchema)),
    creationTime: s.dateTime(),
    lastModificationTime: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
