import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StateTemplateSummary = {
  /** The name of the state template. */
  name?: string;
  /** The Amazon Resource Name (ARN) of the state template. */
  arn?: string;
  /** The Amazon Resource Name (ARN) of the signal catalog associated with the state template. */
  signalCatalogArn?: string;
  /** A brief description of the state template. */
  description?: string;
  /**
   * The time the state template was created, in seconds since epoch (January 1, 1970 at midnight
   * UTC time).
   */
  creationTime?: Date;
  /**
   * The time the state template was last updated, in seconds since epoch (January 1, 1970 at
   * midnight UTC time).
   */
  lastModificationTime?: Date;
  /** The unique ID of the state template. */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stateTemplateSummarySchema: Schema<StateTemplateSummary> = s.object<StateTemplateSummary>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    signalCatalogArn: s.optional(s.string()),
    description: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
    lastModificationTime: s.optional(s.dateTime()),
    id: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
