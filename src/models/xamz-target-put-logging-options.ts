import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutLoggingOptions = {
  IoTAutobahnControlPlanePutLoggingOptions: "IoTAutobahnControlPlane.PutLoggingOptions",
} as const;
export type XAmzTargetPutLoggingOptions =
  | (typeof XAmzTargetPutLoggingOptions)[keyof typeof XAmzTargetPutLoggingOptions]
  | (string & {});

export const xAmzTargetPutLoggingOptionsSchema: EnumSchema<XAmzTargetPutLoggingOptions> =
  s.enumOf<XAmzTargetPutLoggingOptions>(XAmzTargetPutLoggingOptions);
