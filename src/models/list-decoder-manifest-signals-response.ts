import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { signalDecoderSchema, type SignalDecoder } from "./signal-decoder.js";

export type ListDecoderManifestSignalsResponse = {
  /** Information about a list of signals to decode. */
  signalDecoders?: SignalDecoder[];
  /** The token to retrieve the next set of results, or null if there are no more results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDecoderManifestSignalsResponseSchema: Schema<ListDecoderManifestSignalsResponse> =
  s.object<ListDecoderManifestSignalsResponse>(
    {
      signalDecoders: s.optional(s.array(s.lazy(() => signalDecoderSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
