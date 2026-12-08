import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use default decoders for all unmapped signals in the model. You don't need to provide any
 * detailed decoding information. Access to certain Amazon Web Services IoT FleetWise features is
 * currently gated. For more information, see Amazon Web Services Region and feature availability in
 * the Amazon Web Services IoT FleetWise Developer Guide.
 */
export const DefaultForUnmappedSignals = {
  CustomDecoding: "CUSTOM_DECODING",
} as const;
export type DefaultForUnmappedSignals =
  | (typeof DefaultForUnmappedSignals)[keyof typeof DefaultForUnmappedSignals]
  | (string & {});

export const defaultForUnmappedSignalsSchema: EnumSchema<DefaultForUnmappedSignals> =
  s.enumOf<DefaultForUnmappedSignals>(DefaultForUnmappedSignals);
