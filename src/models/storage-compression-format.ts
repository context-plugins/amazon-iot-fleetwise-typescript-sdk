import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * By default, stored data is compressed as a .gzip file. Compressed files have a reduced file size,
 * which can optimize the cost of data storage.
 */
export const StorageCompressionFormat = {
  None: "NONE",
  Gzip: "GZIP",
} as const;
export type StorageCompressionFormat =
  | (typeof StorageCompressionFormat)[keyof typeof StorageCompressionFormat]
  | (string & {});

export const storageCompressionFormatSchema: EnumSchema<StorageCompressionFormat> =
  s.enumOf<StorageCompressionFormat>(StorageCompressionFormat);
