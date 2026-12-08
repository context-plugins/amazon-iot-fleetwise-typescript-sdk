import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { associationBehaviorSchema, type AssociationBehavior } from "./association-behavior.js";
import {
  stateTemplateAssociationSchema,
  type StateTemplateAssociation,
} from "./state-template-association.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateVehicleRequestItem = {
  /** The unique ID of the vehicle to create. */
  vehicleName: string;
  /** The ARN of the vehicle model (model manifest) to create the vehicle from. */
  modelManifestArn: string;
  /** The Amazon Resource Name (ARN) of a decoder manifest associated with the vehicle to create. */
  decoderManifestArn: string;
  /** Static information about a vehicle in a key-value pair. For example: "engine Type" : "v6" */
  attributes?: Record<string, string>;
  /**
   * An option to create a new Amazon Web Services IoT thing when creating a vehicle, or to validate
   * an existing thing as a vehicle.
   */
  associationBehavior?: AssociationBehavior;
  /** Metadata which can be used to manage the vehicle. */
  tags?: Tag[];
  /**
   * Associate state templates to track the state of the vehicle. State templates determine which
   * signal updates the vehicle sends to the cloud.
   */
  stateTemplates?: StateTemplateAssociation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVehicleRequestItemSchema: Schema<CreateVehicleRequestItem> =
  s.object<CreateVehicleRequestItem>(
    {
      vehicleName: s.string(),
      modelManifestArn: s.string(),
      decoderManifestArn: s.string(),
      attributes: s.optional(s.record(s.string(), s.string())),
      associationBehavior: s.optional(s.lazy(() => associationBehaviorSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      stateTemplates: s.optional(s.array(s.lazy(() => stateTemplateAssociationSchema))),
    },
    { additionalProperties: s.json() },
  );
