import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FleetSummary = {
  /** The unique ID of the fleet. */
  id: string;
  /** The Amazon Resource Name (ARN) of the fleet. */
  arn: string;
  /** A brief description of the fleet. */
  description?: string;
  /** The ARN of the signal catalog associated with the fleet. */
  signalCatalogArn: string;
  /**
   * The time the fleet was created, in seconds since epoch (January 1, 1970 at midnight UTC time).
   */
  creationTime: Date;
  /**
   * The time the fleet was last updated in seconds since epoch (January 1, 1970 at midnight UTC
   * time).
   */
  lastModificationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetSummarySchema: Schema<FleetSummary> = s.object<FleetSummary>(
  {
    id: s.string(),
    arn: s.string(),
    description: s.optional(s.string()),
    signalCatalogArn: s.string(),
    creationTime: s.dateTime(),
    lastModificationTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
