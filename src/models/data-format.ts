import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the format that files are saved in the Amazon S3 bucket. You can save files in an Apache
 * Parquet or JSON format. Parquet - Store data in a columnar storage file format. Parquet is
 * optimal for fast data retrieval and can reduce costs. This option is selected by default. JSON -
 * Store data in a standard text-based JSON file format.
 */
export const DataFormat = {
  Json: "JSON",
  Parquet: "PARQUET",
} as const;
export type DataFormat = (typeof DataFormat)[keyof typeof DataFormat] | (string & {});

export const dataFormatSchema: EnumSchema<DataFormat> = s.enumOf<DataFormat>(DataFormat);
