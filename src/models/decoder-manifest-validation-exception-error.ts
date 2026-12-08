import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { invalidNetworkInterfaceSchema, type InvalidNetworkInterface } from "./invalid-network-interface.js";
import { invalidSignalDecoderSchema, type InvalidSignalDecoder } from "./invalid-signal-decoder.js";

export type DecoderManifestValidationExceptionError = {
  /** The request couldn't be completed because of invalid signals in the request. */
  invalidSignals?: InvalidSignalDecoder[];
  /** The request couldn't be completed because of invalid network interfaces in the request. */
  invalidNetworkInterfaces?: InvalidNetworkInterface[];
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const decoderManifestValidationExceptionErrorSchema: Schema<DecoderManifestValidationExceptionError> =
  s.object<DecoderManifestValidationExceptionError>(
    {
      invalidSignals: s.optional(s.array(s.lazy(() => invalidSignalDecoderSchema))),
      invalidNetworkInterfaces: s.optional(s.array(s.lazy(() => invalidNetworkInterfaceSchema))),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
