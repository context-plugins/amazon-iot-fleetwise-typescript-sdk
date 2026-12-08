import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { signalValueTypeSchema, type SignalValueType } from "./signal-value-type.js";

export type CanSignal = {
  /** The ID of the message. */
  messageId: number;
  /** Whether the byte ordering of a CAN message is big-endian. */
  isBigEndian: string;
  /**
   * Determines whether the message is signed (true) or not (false). If it's signed, the message can
   * represent both positive and negative numbers. The isSigned parameter only applies to the
   * INTEGER raw signal type, and it doesn't affect the FLOATING_POINT raw signal type.
   */
  isSigned: string;
  /**
   * Indicates the beginning of the CAN signal. This should always be the least significant bit
   * (LSB). This value might be different from the value in a DBC file. For little endian signals,
   * startBit is the same value as in the DBC file. For big endian signals in a DBC file, the start
   * bit is the most significant bit (MSB). You will have to calculate the LSB instead and pass it
   * as the startBit.
   */
  startBit: number;
  /**
   * The offset used to calculate the signal value. Combined with factor, the calculation is value =
   * raw_value * factor + offset.
   */
  offset: number;
  /** A multiplier used to decode the CAN message. */
  factor: number;
  /** How many bytes of data are in the message. */
  length: number;
  /** The name of the signal. */
  name?: string;
  /** The value type of the signal. The default value is INTEGER. */
  signalValueType?: SignalValueType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const canSignalSchema: Schema<CanSignal> = s.object<CanSignal>(
  {
    messageId: s.int(),
    isBigEndian: s.string(),
    isSigned: s.string(),
    startBit: s.int(),
    offset: s.float64(),
    factor: s.float64(),
    length: s.int(),
    name: s.optional(s.string()),
    signalValueType: s.optional(s.lazy(() => signalValueTypeSchema)),
  },
  { additionalProperties: s.json() },
);
