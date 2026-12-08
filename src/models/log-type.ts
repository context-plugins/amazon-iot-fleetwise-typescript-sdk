import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of log to send data to Amazon CloudWatch Logs. */
export const LogType = {
  Off: "OFF",
  Error: "ERROR",
} as const;
export type LogType = (typeof LogType)[keyof typeof LogType] | (string & {});

export const logTypeSchema: EnumSchema<LogType> = s.enumOf<LogType>(LogType);
