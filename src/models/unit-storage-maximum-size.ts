import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data type of the data to store. */
export const UnitStorageMaximumSize = {
  Mb: "MB",
  Gb: "GB",
  Tb: "TB",
} as const;
export type UnitStorageMaximumSize =
  | (typeof UnitStorageMaximumSize)[keyof typeof UnitStorageMaximumSize]
  | (string & {});

export const unitStorageMaximumSizeSchema: EnumSchema<UnitStorageMaximumSize> =
  s.enumOf<UnitStorageMaximumSize>(UnitStorageMaximumSize);
