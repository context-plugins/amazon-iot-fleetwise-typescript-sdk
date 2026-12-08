import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateTemplateAssociationSchema,
  type StateTemplateAssociation,
} from "./state-template-association.js";

export type GetVehicleResponse = {
  /** The ID of the vehicle. */
  vehicleName?: string;
  /** The Amazon Resource Name (ARN) of the vehicle to retrieve information about. */
  arn?: string;
  /** The ARN of a vehicle model (model manifest) associated with the vehicle. */
  modelManifestArn?: string;
  /** The ARN of a decoder manifest associated with the vehicle. */
  decoderManifestArn?: string;
  /**
   * Static information about a vehicle in a key-value pair. For example: "engineType" : "1.3 L R2"
   */
  attributes?: Record<string, string>;
  /** State templates associated with the vehicle. */
  stateTemplates?: StateTemplateAssociation[];
  /**
   * The time the vehicle was created in seconds since epoch (January 1, 1970 at midnight UTC time).
   */
  creationTime?: Date;
  /**
   * The time the vehicle was last updated in seconds since epoch (January 1, 1970 at midnight UTC
   * time).
   */
  lastModificationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getVehicleResponseSchema: Schema<GetVehicleResponse> = s.object<GetVehicleResponse>(
  {
    vehicleName: s.optional(s.string()),
    arn: s.optional(s.string()),
    modelManifestArn: s.optional(s.string()),
    decoderManifestArn: s.optional(s.string()),
    attributes: s.optional(s.record(s.string(), s.string())),
    stateTemplates: s.optional(s.array(s.lazy(() => stateTemplateAssociationSchema))),
    creationTime: s.optional(s.dateTime()),
    lastModificationTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
