import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { canInterfaceSchema, type CanInterface } from "./can-interface.js";
import { customDecodingInterfaceSchema, type CustomDecodingInterface } from "./custom-decoding-interface.js";
import { obdInterfaceSchema, type ObdInterface } from "./obd-interface.js";
import { typeNetworkInterfaceSchema, type TypeNetworkInterface } from "./type-network-interface.js";
import { vehicleMiddlewareSchema, type VehicleMiddleware } from "./vehicle-middleware.js";

export type NetworkInterface = {
  /** The ID of the network interface. */
  interfaceId: string;
  /**
   * The network protocol for the vehicle. For example, CAN_SIGNAL specifies a protocol that defines
   * how data is communicated between electronic control units (ECUs). OBD_SIGNAL specifies a
   * protocol that defines how self-diagnostic data is communicated between ECUs.
   */
  type: TypeNetworkInterface;
  canInterface?: CanInterface;
  obdInterface?: ObdInterface;
  vehicleMiddleware?: VehicleMiddleware;
  customDecodingInterface?: CustomDecodingInterface;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkInterfaceSchema: Schema<NetworkInterface> = s.object<NetworkInterface>(
  {
    interfaceId: s.string(),
    type: typeNetworkInterfaceSchema,
    canInterface: s.optional(s.lazy(() => canInterfaceSchema)),
    obdInterface: s.optional(s.lazy(() => obdInterfaceSchema)),
    vehicleMiddleware: s.optional(s.lazy(() => vehicleMiddlewareSchema)),
    customDecodingInterface: s.optional(s.lazy(() => customDecodingInterfaceSchema)),
  },
  { additionalProperties: s.json() },
);
