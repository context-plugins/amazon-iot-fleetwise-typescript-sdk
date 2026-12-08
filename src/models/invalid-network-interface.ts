import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reasonInvalidNetworkInterfaceSchema,
  type ReasonInvalidNetworkInterface,
} from "./reason-invalid-network-interface.js";

export type InvalidNetworkInterface = {
  /** The ID of the interface that isn't valid. */
  interfaceId?: string;
  /** A message about why the interface isn't valid. */
  reason?: ReasonInvalidNetworkInterface;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidNetworkInterfaceSchema: Schema<InvalidNetworkInterface> =
  s.object<InvalidNetworkInterface>(
    {
      interfaceId: s.optional(s.string()),
      reason: s.optional(s.lazy(() => reasonInvalidNetworkInterfaceSchema)),
    },
    { additionalProperties: s.json() },
  );
