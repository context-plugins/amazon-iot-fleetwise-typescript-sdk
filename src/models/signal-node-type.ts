import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of node in the signal catalog. */
export const SignalNodeType = {
  Sensor: "SENSOR",
  Actuator: "ACTUATOR",
  Attribute: "ATTRIBUTE",
  Branch: "BRANCH",
  CustomStruct: "CUSTOM_STRUCT",
  CustomProperty: "CUSTOM_PROPERTY",
} as const;
export type SignalNodeType = (typeof SignalNodeType)[keyof typeof SignalNodeType] | (string & {});

export const signalNodeTypeSchema: EnumSchema<SignalNodeType> = s.enumOf<SignalNodeType>(SignalNodeType);
