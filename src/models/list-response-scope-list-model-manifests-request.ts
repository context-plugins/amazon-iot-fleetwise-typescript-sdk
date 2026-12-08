import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When you set the listResponseScope parameter to METADATA_ONLY, the list response includes: model
 * manifest name, Amazon Resource Name (ARN), creation time, and last modification time.
 */
export const ListResponseScopeListModelManifestsRequest = {
  MetadataOnly: "METADATA_ONLY",
} as const;
export type ListResponseScopeListModelManifestsRequest =
  | (typeof ListResponseScopeListModelManifestsRequest)[keyof typeof ListResponseScopeListModelManifestsRequest]
  | (string & {});

export const listResponseScopeListModelManifestsRequestSchema: EnumSchema<ListResponseScopeListModelManifestsRequest> =
  s.enumOf<ListResponseScopeListModelManifestsRequest>(ListResponseScopeListModelManifestsRequest);
