import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeUpdateModeSchema, type AttributeUpdateMode } from "./attribute-update-mode.js";
import {
  stateTemplateAssociationSchema,
  type StateTemplateAssociation,
} from "./state-template-association.js";

export type UpdateVehicleRequest = {
  /** The unique ID of the vehicle to update. */
  vehicleName: string;
  /** The ARN of a vehicle model (model manifest) associated with the vehicle. */
  modelManifestArn?: string;
  /** The ARN of the decoder manifest associated with this vehicle. */
  decoderManifestArn?: string;
  /**
   * Static information about a vehicle in a key-value pair. For example: "engineType" : "1.3 L R2"
   */
  attributes?: Record<string, string>;
  /**
   * The method the specified attributes will update the existing attributes on the vehicle.
   * UseOverwite to replace the vehicle attributes with the specified attributes. Or use Merge to
   * combine all attributes. This is required if attributes are present in the input.
   */
  attributeUpdateMode?: AttributeUpdateMode;
  /** Associate state templates with the vehicle. */
  stateTemplatesToAdd?: StateTemplateAssociation[];
  /** Remove state templates from the vehicle. */
  stateTemplatesToRemove?: string[];
  /**
   * Change the stateTemplateUpdateStrategy of state templates already associated with the vehicle.
   */
  stateTemplatesToUpdate?: StateTemplateAssociation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateVehicleRequestSchema: Schema<UpdateVehicleRequest> = s.object<UpdateVehicleRequest>(
  {
    vehicleName: s.string(),
    modelManifestArn: s.optional(s.string()),
    decoderManifestArn: s.optional(s.string()),
    attributes: s.optional(s.record(s.string(), s.string())),
    attributeUpdateMode: s.optional(s.lazy(() => attributeUpdateModeSchema)),
    stateTemplatesToAdd: s.optional(s.array(s.lazy(() => stateTemplateAssociationSchema))),
    stateTemplatesToRemove: s.optional(s.array(s.string())),
    stateTemplatesToUpdate: s.optional(s.array(s.lazy(() => stateTemplateAssociationSchema))),
  },
  { additionalProperties: s.json() },
);
