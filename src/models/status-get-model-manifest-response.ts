import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the vehicle model. If the status is ACTIVE, the vehicle model can't be edited. You
 * can edit the vehicle model if the status is marked DRAFT.
 */
export const StatusGetModelManifestResponse = {
  Active: "ACTIVE",
  Draft: "DRAFT",
  Invalid: "INVALID",
  Validating: "VALIDATING",
} as const;
export type StatusGetModelManifestResponse =
  | (typeof StatusGetModelManifestResponse)[keyof typeof StatusGetModelManifestResponse]
  | (string & {});

export const statusGetModelManifestResponseSchema: EnumSchema<StatusGetModelManifestResponse> =
  s.enumOf<StatusGetModelManifestResponse>(StatusGetModelManifestResponse);
