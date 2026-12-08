import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { signalValueTypeSchema, type SignalValueType } from "./signal-value-type.js";

export type ObdSignal = {
  /** The length of the requested data. */
  pidResponseLength: number;
  /** The mode of operation (diagnostic service) in a message. */
  serviceMode: number;
  /** The diagnostic code used to request data from a vehicle for this signal. */
  pid: number;
  /** A multiplier used to decode the message. */
  scaling: number;
  /**
   * The offset used to calculate the signal value. Combined with scaling, the calculation is value
   * = raw_value * scaling + offset.
   */
  offset: number;
  /** Indicates the beginning of the message. */
  startByte: number;
  /** The length of a message. */
  byteLength: number;
  /** The number of positions to shift bits in the message. */
  bitRightShift?: number;
  /** The number of bits to mask in a message. */
  bitMaskLength?: number;
  /**
   * Determines whether the message is signed (true) or not (false). If it's signed, the message can
   * represent both positive and negative numbers. The isSigned parameter only applies to the
   * INTEGER raw signal type, and it doesn't affect the FLOATING_POINT raw signal type. The default
   * value is false.
   */
  isSigned?: string;
  /** The value type of the signal. The default value is INTEGER. */
  signalValueType?: SignalValueType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const obdSignalSchema: Schema<ObdSignal> = s.object<ObdSignal>(
  {
    pidResponseLength: s.int(),
    serviceMode: s.int(),
    pid: s.int(),
    scaling: s.float64(),
    offset: s.float64(),
    startByte: s.int(),
    byteLength: s.int(),
    bitRightShift: s.optional(s.int()),
    bitMaskLength: s.optional(s.int()),
    isSigned: s.optional(s.string()),
    signalValueType: s.optional(s.lazy(() => signalValueTypeSchema)),
  },
  { additionalProperties: s.json() },
);
