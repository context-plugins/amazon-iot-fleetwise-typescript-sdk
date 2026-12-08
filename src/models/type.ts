import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The network protocol for the vehicle. For example, CAN_SIGNAL specifies a protocol that defines
 * how data is communicated between electronic control units (ECUs). OBD_SIGNAL specifies a protocol
 * that defines how self-diagnostic data is communicated between ECUs.
 */
export const Type = {
  CanSignal: "CAN_SIGNAL",
  ObdSignal: "OBD_SIGNAL",
  MessageSignal: "MESSAGE_SIGNAL",
  CustomDecodingSignal: "CUSTOM_DECODING_SIGNAL",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
