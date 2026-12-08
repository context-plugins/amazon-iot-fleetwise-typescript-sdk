import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SignalCatalogSummary = {
  /** The name of the signal catalog. */
  name?: string;
  /** The Amazon Resource Name (ARN) of the signal catalog. */
  arn?: string;
  /**
   * The time the signal catalog was created in seconds since epoch (January 1, 1970 at midnight UTC
   * time).
   */
  creationTime?: Date;
  /**
   * The time the signal catalog was last updated in seconds since epoch (January 1, 1970 at
   * midnight UTC time).
   */
  lastModificationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const signalCatalogSummarySchema: Schema<SignalCatalogSummary> = s.object<SignalCatalogSummary>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
    lastModificationTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
