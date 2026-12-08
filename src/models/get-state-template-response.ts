import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetStateTemplateResponse = {
  /** The name of the state template. */
  name?: string;
  /** The Amazon Resource Name (ARN) of the state template. */
  arn?: string;
  /** A brief description of the state template. */
  description?: string;
  /** The ARN of the signal catalog associated with the state template. */
  signalCatalogArn?: string;
  /**
   * A list of signals from which data is collected. The state template properties contain the fully
   * qualified names of the signals.
   */
  stateTemplateProperties?: string[];
  /**
   * A list of vehicle attributes associated with the payload published on the state template's MQTT
   * topic. Default: An empty array
   */
  dataExtraDimensions?: string[];
  /**
   * A list of vehicle attributes to associate with user properties of the messages published on the
   * state template's MQTT topic. Default: An empty array
   */
  metadataExtraDimensions?: string[];
  /**
   * The time the state template was created in seconds since epoch (January 1, 1970 at midnight UTC
   * time).
   */
  creationTime?: Date;
  /**
   * The time the state template was last updated in seconds since epoch (January 1, 1970 at
   * midnight UTC time).
   */
  lastModificationTime?: Date;
  /** The unique ID of the state template. */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStateTemplateResponseSchema: Schema<GetStateTemplateResponse> =
  s.object<GetStateTemplateResponse>(
    {
      name: s.optional(s.string()),
      arn: s.optional(s.string()),
      description: s.optional(s.string()),
      signalCatalogArn: s.optional(s.string()),
      stateTemplateProperties: s.optional(s.array(s.string())),
      dataExtraDimensions: s.optional(s.array(s.string())),
      metadataExtraDimensions: s.optional(s.array(s.string())),
      creationTime: s.optional(s.dateTime()),
      lastModificationTime: s.optional(s.dateTime()),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
