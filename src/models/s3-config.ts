import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataFormatSchema, type DataFormat } from "./data-format.js";
import {
  storageCompressionFormatSchema,
  type StorageCompressionFormat,
} from "./storage-compression-format.js";

export type S3Config = {
  /** The Amazon Resource Name (ARN) of the Amazon S3 bucket. */
  bucketArn: string;
  /**
   * Specify the format that files are saved in the Amazon S3 bucket. You can save files in an
   * Apache Parquet or JSON format. Parquet - Store data in a columnar storage file format. Parquet
   * is optimal for fast data retrieval and can reduce costs. This option is selected by default.
   * JSON - Store data in a standard text-based JSON file format.
   */
  dataFormat?: DataFormat;
  /**
   * By default, stored data is compressed as a .gzip file. Compressed files have a reduced file
   * size, which can optimize the cost of data storage.
   */
  storageCompressionFormat?: StorageCompressionFormat;
  /**
   * Enter an S3 bucket prefix. The prefix is the string of characters after the bucket name and
   * before the object name. You can use the prefix to organize data stored in Amazon S3 buckets.
   * For more information, see Organizing objects using prefixes in the Amazon Simple Storage
   * Service User Guide. By default, Amazon Web Services IoT FleetWise sets the prefix
   * processed-data/year=YY/month=MM/date=DD/hour=HH/ (in UTC) to data it delivers to Amazon S3. You
   * can enter a prefix to append it to this default prefix. For example, if you enter the prefix
   * vehicles, the prefix will be vehicles/processed-data/ye
   */
  prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3ConfigSchema: Schema<S3Config> = s.object<S3Config>(
  {
    bucketArn: s.string(),
    dataFormat: s.optional(s.lazy(() => dataFormatSchema)),
    storageCompressionFormat: s.optional(s.lazy(() => storageCompressionFormatSchema)),
    prefix: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
