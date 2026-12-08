import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateStateTemplateRequest = {
  /** The unique ID of the state template. */
  identifier: string;
  /** A brief description of the state template. */
  description?: string;
  /** Add signals from which data is collected as part of the state template. */
  stateTemplatePropertiesToAdd?: string[];
  /** Remove signals from which data is collected as part of the state template. */
  stateTemplatePropertiesToRemove?: string[];
  /**
   * A list of vehicle attributes to associate with the payload published on the state template's
   * MQTT topic. (See Processing last known state vehicle data using MQTT messaging). For example,
   * if you add Vehicle.Attributes.Make and Vehicle.Attributes.Model attributes, Amazon Web Services
   * IoT FleetWise will enrich the protobuf encoded payload with those attributes in the
   * extraDimensions field. Default: An empty array
   */
  dataExtraDimensions?: string[];
  /**
   * A list of vehicle attributes to associate with user properties of the messages published on the
   * state template's MQTT topic. (See Processing last known state vehicle data using MQTT
   * messaging). For example, if you add Vehicle.Attributes.Make and Vehicle.Attributes.Model
   * attributes, Amazon Web Services IoT FleetWise will include these attributes as User Properties
   * with the MQTT message.
   */
  metadataExtraDimensions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateStateTemplateRequestSchema: Schema<UpdateStateTemplateRequest> =
  s.object<UpdateStateTemplateRequest>(
    {
      identifier: s.string(),
      description: s.optional(s.string()),
      stateTemplatePropertiesToAdd: s.optional(s.array(s.string())),
      stateTemplatePropertiesToRemove: s.optional(s.array(s.string())),
      dataExtraDimensions: s.optional(s.array(s.string())),
      metadataExtraDimensions: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
