import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When you set the listResponseScope parameter to METADATA_ONLY, the list response includes:
 * decoder manifest name, Amazon Resource Name (ARN), creation time, and last modification time.
 */
export const ListResponseScopeListDecoderManifestsRequest = {
  MetadataOnly: "METADATA_ONLY",
} as const;
export type ListResponseScopeListDecoderManifestsRequest =
  | (typeof ListResponseScopeListDecoderManifestsRequest)[keyof typeof ListResponseScopeListDecoderManifestsRequest]
  | (string & {});

export const listResponseScopeListDecoderManifestsRequestSchema: EnumSchema<ListResponseScopeListDecoderManifestsRequest> =
  s.enumOf<ListResponseScopeListDecoderManifestsRequest>(ListResponseScopeListDecoderManifestsRequest);
