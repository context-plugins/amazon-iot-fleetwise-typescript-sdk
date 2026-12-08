import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the decoder manifest. If the status is ACTIVE, the decoder manifest can't be edited.
 * If the status is marked DRAFT, you can edit the decoder manifest.
 */
export const StatusActive = {
  Active: "ACTIVE",
  Draft: "DRAFT",
  Invalid: "INVALID",
  Validating: "VALIDATING",
} as const;
export type StatusActive = (typeof StatusActive)[keyof typeof StatusActive] | (string & {});

export const statusActiveSchema: EnumSchema<StatusActive> = s.enumOf<StatusActive>(StatusActive);
