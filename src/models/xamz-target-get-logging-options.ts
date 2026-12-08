import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetLoggingOptions = {
  IoTAutobahnControlPlaneGetLoggingOptions: "IoTAutobahnControlPlane.GetLoggingOptions",
} as const;
export type XAmzTargetGetLoggingOptions =
  | (typeof XAmzTargetGetLoggingOptions)[keyof typeof XAmzTargetGetLoggingOptions]
  | (string & {});

export const xAmzTargetGetLoggingOptionsSchema: EnumSchema<XAmzTargetGetLoggingOptions> =
  s.enumOf<XAmzTargetGetLoggingOptions>(XAmzTargetGetLoggingOptions);
