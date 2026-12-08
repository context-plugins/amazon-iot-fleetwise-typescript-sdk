import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the vehicle model. If the status is ACTIVE, the vehicle model can't be edited. If
 * the status is DRAFT, you can edit the vehicle model.
 */
export const StatusDraft = {
  Active: "ACTIVE",
  Draft: "DRAFT",
  Invalid: "INVALID",
  Validating: "VALIDATING",
} as const;
export type StatusDraft = (typeof StatusDraft)[keyof typeof StatusDraft] | (string & {});

export const statusDraftSchema: EnumSchema<StatusDraft> = s.enumOf<StatusDraft>(StatusDraft);
