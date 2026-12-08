import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A message about why the signal decoder isn't valid. */
export const Reason = {
  DuplicateSignal: "DUPLICATE_SIGNAL",
  ConflictingSignal: "CONFLICTING_SIGNAL",
  SignalToAddAlreadyExists: "SIGNAL_TO_ADD_ALREADY_EXISTS",
  SignalNotAssociatedWithNetworkInterface: "SIGNAL_NOT_ASSOCIATED_WITH_NETWORK_INTERFACE",
  NetworkInterfaceTypeIncompatibleWithSignalDecoderType:
    "NETWORK_INTERFACE_TYPE_INCOMPATIBLE_WITH_SIGNAL_DECODER_TYPE",
  SignalNotInModel: "SIGNAL_NOT_IN_MODEL",
  CanSignalInfoIsNull: "CAN_SIGNAL_INFO_IS_NULL",
  ObdSignalInfoIsNull: "OBD_SIGNAL_INFO_IS_NULL",
  NoDecoderInfoForSignalInModel: "NO_DECODER_INFO_FOR_SIGNAL_IN_MODEL",
  MessageSignalInfoIsNull: "MESSAGE_SIGNAL_INFO_IS_NULL",
  SignalDecoderTypeIncompatibleWithMessageSignalType:
    "SIGNAL_DECODER_TYPE_INCOMPATIBLE_WITH_MESSAGE_SIGNAL_TYPE",
  StructSizeMismatch: "STRUCT_SIZE_MISMATCH",
  NoSignalInCatalogForDecoderSignal: "NO_SIGNAL_IN_CATALOG_FOR_DECODER_SIGNAL",
  SignalDecoderIncompatibleWithSignalCatalog: "SIGNAL_DECODER_INCOMPATIBLE_WITH_SIGNAL_CATALOG",
  EmptyMessageSignal: "EMPTY_MESSAGE_SIGNAL",
  CustomDecodingSignalInfoIsNull: "CUSTOM_DECODING_SIGNAL_INFO_IS_NULL",
} as const;
export type Reason = (typeof Reason)[keyof typeof Reason] | (string & {});

export const reasonSchema: EnumSchema<Reason> = s.enumOf<Reason>(Reason);
