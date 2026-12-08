import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  associationBehaviorCreateVehicleRequestSchema,
  type AssociationBehaviorCreateVehicleRequest,
} from "./association-behavior-create-vehicle-request.js";
import {
  stateTemplateAssociationSchema,
  type StateTemplateAssociation,
} from "./state-template-association.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateVehicleRequest = {
  /** The unique ID of the vehicle to create. */
  vehicleName: string;
  /** The Amazon Resource Name ARN of a vehicle model. */
  modelManifestArn: string;
  /** The ARN of a decoder manifest. */
  decoderManifestArn: string;
  /**
   * Static information about a vehicle in a key-value pair. For example: "engineType" : "1.3 L R2"
   * To use attributes with Campaigns or State Templates, you must include them using the request
   * parameters dataExtraDimensions and/or metadataExtraDimensions (for state templates only) when
   * creating your campaign/state template.
   */
  attributes?: Record<string, string>;
  /**
   * An option to create a new Amazon Web Services IoT thing when creating a vehicle, or to validate
   * an existing Amazon Web Services IoT thing as a vehicle. Default:
   */
  associationBehavior?: AssociationBehaviorCreateVehicleRequest;
  /** Metadata that can be used to manage the vehicle. */
  tags?: Tag[];
  /**
   * Associate state templates with the vehicle. You can monitor the last known state of the vehicle
   * in near real time.
   */
  stateTemplates?: StateTemplateAssociation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVehicleRequestSchema: Schema<CreateVehicleRequest> = s.object<CreateVehicleRequest>(
  {
    vehicleName: s.string(),
    modelManifestArn: s.string(),
    decoderManifestArn: s.string(),
    attributes: s.optional(s.record(s.string(), s.string())),
    associationBehavior: s.optional(s.lazy(() => associationBehaviorCreateVehicleRequestSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    stateTemplates: s.optional(s.array(s.lazy(() => stateTemplateAssociationSchema))),
  },
  { additionalProperties: s.json() },
);
