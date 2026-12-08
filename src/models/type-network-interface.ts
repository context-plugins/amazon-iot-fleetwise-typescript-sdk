import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The network protocol for the vehicle. For example, CAN_SIGNAL specifies a protocol that defines
 * how data is communicated between electronic control units (ECUs). OBD_SIGNAL specifies a protocol
 * that defines how self-diagnostic data is communicated between ECUs.
 */
export const TypeNetworkInterface = {
  CanInterface: "CAN_INTERFACE",
  ObdInterface: "OBD_INTERFACE",
  VehicleMiddleware: "VEHICLE_MIDDLEWARE",
  CustomDecodingInterface: "CUSTOM_DECODING_INTERFACE",
} as const;
export type TypeNetworkInterface =
  | (typeof TypeNetworkInterface)[keyof typeof TypeNetworkInterface]
  | (string & {});

export const typeNetworkInterfaceSchema: EnumSchema<TypeNetworkInterface> =
  s.enumOf<TypeNetworkInterface>(TypeNetworkInterface);
