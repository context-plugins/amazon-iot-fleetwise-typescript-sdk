import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkInterfaceSchema, type NetworkInterface } from "./network-interface.js";

export type ListDecoderManifestNetworkInterfacesResponse = {
  /** A list of information about network interfaces. */
  networkInterfaces?: NetworkInterface[];
  /** The token to retrieve the next set of results, or null if there are no more results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDecoderManifestNetworkInterfacesResponseSchema: Schema<ListDecoderManifestNetworkInterfacesResponse> =
  s.object<ListDecoderManifestNetworkInterfacesResponse>(
    {
      networkInterfaces: s.optional(s.array(s.lazy(() => networkInterfaceSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
