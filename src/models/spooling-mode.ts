import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines whether to store collected data after a vehicle lost a connection with the cloud.
 * After a connection is re-established, the data is automatically forwarded to Amazon Web Services
 * IoT FleetWise. If you want to store collected data when a vehicle loses connection with the
 * cloud, use TO_DISK. If it's not specified, OFF is used. Default: OFF
 */
export const SpoolingMode = {
  Off: "OFF",
  ToDisk: "TO_DISK",
} as const;
export type SpoolingMode = (typeof SpoolingMode)[keyof typeof SpoolingMode] | (string & {});

export const spoolingModeSchema: EnumSchema<SpoolingMode> = s.enumOf<SpoolingMode>(SpoolingMode);
