import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines whether to compress signals before transmitting data to Amazon Web Services IoT
 * FleetWise. If you don't want to compress the signals, use OFF. If it's not specified, SNAPPY is
 * used. Default: SNAPPY
 */
export const Compression = {
  Off: "OFF",
  Snappy: "SNAPPY",
} as const;
export type Compression = (typeof Compression)[keyof typeof Compression] | (string & {});

export const compressionSchema: EnumSchema<Compression> = s.enumOf<Compression>(Compression);
