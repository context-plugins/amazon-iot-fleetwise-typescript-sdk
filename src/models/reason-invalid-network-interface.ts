import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A message about why the interface isn't valid. */
export const ReasonInvalidNetworkInterface = {
  DuplicateNetworkInterface: "DUPLICATE_NETWORK_INTERFACE",
  ConflictingNetworkInterface: "CONFLICTING_NETWORK_INTERFACE",
  NetworkInterfaceToAddAlreadyExists: "NETWORK_INTERFACE_TO_ADD_ALREADY_EXISTS",
  CanNetworkInterfaceInfoIsNull: "CAN_NETWORK_INTERFACE_INFO_IS_NULL",
  ObdNetworkInterfaceInfoIsNull: "OBD_NETWORK_INTERFACE_INFO_IS_NULL",
  NetworkInterfaceToRemoveAssociatedWithSignals: "NETWORK_INTERFACE_TO_REMOVE_ASSOCIATED_WITH_SIGNALS",
  VehicleMiddlewareNetworkInterfaceInfoIsNull: "VEHICLE_MIDDLEWARE_NETWORK_INTERFACE_INFO_IS_NULL",
  CustomDecodingSignalNetworkInterfaceInfoIsNull: "CUSTOM_DECODING_SIGNAL_NETWORK_INTERFACE_INFO_IS_NULL",
} as const;
export type ReasonInvalidNetworkInterface =
  | (typeof ReasonInvalidNetworkInterface)[keyof typeof ReasonInvalidNetworkInterface]
  | (string & {});

export const reasonInvalidNetworkInterfaceSchema: EnumSchema<ReasonInvalidNetworkInterface> =
  s.enumOf<ReasonInvalidNetworkInterface>(ReasonInvalidNetworkInterface);
