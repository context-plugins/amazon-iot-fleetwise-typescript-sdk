import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { canSignalSchema, type CanSignal } from "./can-signal.js";
import { customDecodingSignalSchema, type CustomDecodingSignal } from "./custom-decoding-signal.js";
import { messageSignalSchema, type MessageSignal } from "./message-signal.js";
import { obdSignalSchema, type ObdSignal } from "./obd-signal.js";
import { typeSchema, type Type } from "./type.js";

export type SignalDecoder = {
  /** The fully qualified name of a signal decoder as defined in a vehicle model. */
  fullyQualifiedName: string;
  /**
   * The network protocol for the vehicle. For example, CAN_SIGNAL specifies a protocol that defines
   * how data is communicated between electronic control units (ECUs). OBD_SIGNAL specifies a
   * protocol that defines how self-diagnostic data is communicated between ECUs.
   */
  type: Type;
  /** The ID of a network interface that specifies what network protocol a vehicle follows. */
  interfaceId: string;
  canSignal?: CanSignal;
  obdSignal?: ObdSignal;
  messageSignal?: MessageSignal;
  customDecodingSignal?: CustomDecodingSignal;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const signalDecoderSchema: Schema<SignalDecoder> = s.object<SignalDecoder>(
  {
    fullyQualifiedName: s.string(),
    type: typeSchema,
    interfaceId: s.string(),
    canSignal: s.optional(s.lazy(() => canSignalSchema)),
    obdSignal: s.optional(s.lazy(() => obdSignalSchema)),
    messageSignal: s.optional(s.lazy(() => messageSignalSchema)),
    customDecodingSignal: s.optional(s.lazy(() => customDecodingSignalSchema)),
  },
  { additionalProperties: s.json() },
);
