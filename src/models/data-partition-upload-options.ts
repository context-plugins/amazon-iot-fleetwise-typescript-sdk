import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataPartitionUploadOptions = {
  /**
   * The logical expression used to recognize what data to collect. For example,
   * $variable.`Vehicle.OutsideAirTemperature` &gt;= 105.0.
   */
  expression: string;
  /**
   * The version of the condition language. Defaults to the most recent condition language version.
   */
  conditionLanguageVersion?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataPartitionUploadOptionsSchema: Schema<DataPartitionUploadOptions> =
  s.object<DataPartitionUploadOptions>(
    {
      expression: s.string(),
      conditionLanguageVersion: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
