import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateStateTemplateRequest = {
  /** The name of the state template. */
  name: string;
  /** A brief description of the state template. */
  description?: string;
  /** The ARN of the signal catalog associated with the state template. */
  signalCatalogArn: string;
  /**
   * A list of signals from which data is collected. The state template properties contain the fully
   * qualified names of the signals.
   */
  stateTemplateProperties: string[];
  /**
   * A list of vehicle attributes to associate with the payload published on the state template's
   * MQTT topic. (See Processing last known state vehicle data using MQTT messaging). For example,
   * if you add Vehicle.Attributes.Make and Vehicle.Attributes.Model attributes, Amazon Web Services
   * IoT FleetWise will enrich the protobuf encoded payload with those attributes in the
   * extraDimensions field.
   */
  dataExtraDimensions?: string[];
  /**
   * A list of vehicle attributes to associate with user properties of the messages published on the
   * state template's MQTT topic. (See Processing last known state vehicle data using MQTT
   * messaging). For example, if you add Vehicle.Attributes.Make and Vehicle.Attributes.Model
   * attributes, Amazon Web Services IoT FleetWise will include these attributes as User Properties
   * with the MQTT message. Default: An empty array
   */
  metadataExtraDimensions?: string[];
  /** Metadata that can be used to manage the state template. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createStateTemplateRequestSchema: Schema<CreateStateTemplateRequest> =
  s.object<CreateStateTemplateRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      signalCatalogArn: s.string(),
      stateTemplateProperties: s.array(s.string()),
      dataExtraDimensions: s.optional(s.array(s.string())),
      metadataExtraDimensions: s.optional(s.array(s.string())),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
