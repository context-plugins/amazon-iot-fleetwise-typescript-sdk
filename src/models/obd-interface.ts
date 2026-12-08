import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ObdInterface = {
  /** The name of the interface. */
  name: string;
  /** The ID of the message requesting vehicle data. */
  requestMessageId: number;
  /** The standard OBD II PID. */
  obdStandard?: string;
  /** The maximum number message requests per second. */
  pidRequestIntervalSeconds?: number;
  /** The maximum number message requests per diagnostic trouble code per second. */
  dtcRequestIntervalSeconds?: number;
  /** Whether to use extended IDs in the message. */
  useExtendedIds?: string;
  /** Whether the vehicle has a transmission control module (TCM). */
  hasTransmissionEcu?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const obdInterfaceSchema: Schema<ObdInterface> = s.object<ObdInterface>(
  {
    name: s.string(),
    requestMessageId: s.int(),
    obdStandard: s.optional(s.string()),
    pidRequestIntervalSeconds: s.optional(s.int()),
    dtcRequestIntervalSeconds: s.optional(s.int()),
    useExtendedIds: s.optional(s.string()),
    hasTransmissionEcu: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
