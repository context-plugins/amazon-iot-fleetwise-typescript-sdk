import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  defaultForUnmappedSignalsSchema,
  type DefaultForUnmappedSignals,
} from "./default-for-unmapped-signals.js";
import { networkInterfaceSchema, type NetworkInterface } from "./network-interface.js";
import { signalDecoderSchema, type SignalDecoder } from "./signal-decoder.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateDecoderManifestRequest = {
  /** The unique name of the decoder manifest to create. */
  name: string;
  /** A brief description of the decoder manifest. */
  description?: string;
  /** The Amazon Resource Name (ARN) of the vehicle model (model manifest). */
  modelManifestArn: string;
  /** A list of information about signal decoders. */
  signalDecoders?: SignalDecoder[];
  /** A list of information about available network interfaces. */
  networkInterfaces?: NetworkInterface[];
  /**
   * Use default decoders for all unmapped signals in the model. You don't need to provide any
   * detailed decoding information. Access to certain Amazon Web Services IoT FleetWise features is
   * currently gated. For more information, see Amazon Web Services Region and feature availability
   * in the Amazon Web Services IoT FleetWise Developer Guide.
   */
  defaultForUnmappedSignals?: DefaultForUnmappedSignals;
  /** Metadata that can be used to manage the decoder manifest. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDecoderManifestRequestSchema: Schema<CreateDecoderManifestRequest> =
  s.object<CreateDecoderManifestRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      modelManifestArn: s.string(),
      signalDecoders: s.optional(s.array(s.lazy(() => signalDecoderSchema))),
      networkInterfaces: s.optional(s.array(s.lazy(() => networkInterfaceSchema))),
      defaultForUnmappedSignals: s.optional(s.lazy(() => defaultForUnmappedSignalsSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
