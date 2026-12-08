import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the decoder manifest. If the status is ACTIVE, the decoder manifest can't be edited.
 * If the status is DRAFT, you can edit the decoder manifest.
 */
export const StatusUpdateDecoderManifestRequest = {
  Active: "ACTIVE",
  Draft: "DRAFT",
  Invalid: "INVALID",
  Validating: "VALIDATING",
} as const;
export type StatusUpdateDecoderManifestRequest =
  | (typeof StatusUpdateDecoderManifestRequest)[keyof typeof StatusUpdateDecoderManifestRequest]
  | (string & {});

export const statusUpdateDecoderManifestRequestSchema: EnumSchema<StatusUpdateDecoderManifestRequest> =
  s.enumOf<StatusUpdateDecoderManifestRequest>(StatusUpdateDecoderManifestRequest);
