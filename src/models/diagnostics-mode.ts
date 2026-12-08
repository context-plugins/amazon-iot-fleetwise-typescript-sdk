import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Option for a vehicle to send diagnostic trouble codes to Amazon Web Services IoT FleetWise. If
 * you want to send diagnostic trouble codes, use SEND_ACTIVE_DTCS. If it's not specified, OFF is
 * used. Default: OFF
 */
export const DiagnosticsMode = {
  Off: "OFF",
  SendActiveDtcs: "SEND_ACTIVE_DTCS",
} as const;
export type DiagnosticsMode = (typeof DiagnosticsMode)[keyof typeof DiagnosticsMode] | (string & {});

export const diagnosticsModeSchema: EnumSchema<DiagnosticsMode> = s.enumOf<DiagnosticsMode>(DiagnosticsMode);
