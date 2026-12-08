import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VehicleSummary = {
  /** The unique ID of the vehicle. */
  vehicleName: string;
  /** The Amazon Resource Name (ARN) of the vehicle. */
  arn: string;
  /** The ARN of a vehicle model (model manifest) associated with the vehicle. */
  modelManifestArn: string;
  /** The ARN of a decoder manifest associated with the vehicle. */
  decoderManifestArn: string;
  /**
   * The time the vehicle was created in seconds since epoch (January 1, 1970 at midnight UTC time).
   */
  creationTime: Date;
  /**
   * The time the vehicle was last updated in seconds since epoch (January 1, 1970 at midnight UTC
   * time).
   */
  lastModificationTime: Date;
  /**
   * Static information about a vehicle in a key-value pair. For example: "engineType" : "1.3 L R2"
   */
  attributes?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vehicleSummarySchema: Schema<VehicleSummary> = s.object<VehicleSummary>(
  {
    vehicleName: s.string(),
    arn: s.string(),
    modelManifestArn: s.string(),
    decoderManifestArn: s.string(),
    creationTime: s.dateTime(),
    lastModificationTime: s.dateTime(),
    attributes: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
