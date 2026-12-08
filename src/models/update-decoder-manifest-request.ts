import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  defaultForUnmappedSignalsSchema,
  type DefaultForUnmappedSignals,
} from "./default-for-unmapped-signals.js";
import { networkInterfaceSchema, type NetworkInterface } from "./network-interface.js";
import { signalDecoderSchema, type SignalDecoder } from "./signal-decoder.js";
import {
  statusUpdateDecoderManifestRequestSchema,
  type StatusUpdateDecoderManifestRequest,
} from "./status-update-decoder-manifest-request.js";

export type UpdateDecoderManifestRequest = {
  /** The name of the decoder manifest to update. */
  name: string;
  /** A brief description of the decoder manifest to update. */
  description?: string;
  /** A list of information about decoding additional signals to add to the decoder manifest. */
  signalDecodersToAdd?: SignalDecoder[];
  /** A list of updated information about decoding signals to update in the decoder manifest. */
  signalDecodersToUpdate?: SignalDecoder[];
  /** A list of signal decoders to remove from the decoder manifest. */
  signalDecodersToRemove?: string[];
  /** A list of information about the network interfaces to add to the decoder manifest. */
  networkInterfacesToAdd?: NetworkInterface[];
  /** A list of information about the network interfaces to update in the decoder manifest. */
  networkInterfacesToUpdate?: NetworkInterface[];
  /** A list of network interfaces to remove from the decoder manifest. */
  networkInterfacesToRemove?: string[];
  /**
   * The state of the decoder manifest. If the status is ACTIVE, the decoder manifest can't be
   * edited. If the status is DRAFT, you can edit the decoder manifest.
   */
  status?: StatusUpdateDecoderManifestRequest;
  /**
   * Use default decoders for all unmapped signals in the model. You don't need to provide any
   * detailed decoding information. Access to certain Amazon Web Services IoT FleetWise features is
   * currently gated. For more information, see Amazon Web Services Region and feature availability
   * in the Amazon Web Services IoT FleetWise Developer Guide.
   */
  defaultForUnmappedSignals?: DefaultForUnmappedSignals;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDecoderManifestRequestSchema: Schema<UpdateDecoderManifestRequest> =
  s.object<UpdateDecoderManifestRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      signalDecodersToAdd: s.optional(s.array(s.lazy(() => signalDecoderSchema))),
      signalDecodersToUpdate: s.optional(s.array(s.lazy(() => signalDecoderSchema))),
      signalDecodersToRemove: s.optional(s.array(s.string())),
      networkInterfacesToAdd: s.optional(s.array(s.lazy(() => networkInterfaceSchema))),
      networkInterfacesToUpdate: s.optional(s.array(s.lazy(() => networkInterfaceSchema))),
      networkInterfacesToRemove: s.optional(s.array(s.string())),
      status: s.optional(s.lazy(() => statusUpdateDecoderManifestRequestSchema)),
      defaultForUnmappedSignals: s.optional(s.lazy(() => defaultForUnmappedSignalsSchema)),
    },
    { additionalProperties: s.json() },
  );
