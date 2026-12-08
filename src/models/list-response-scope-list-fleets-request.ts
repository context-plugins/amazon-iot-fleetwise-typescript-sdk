import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When you set the listResponseScope parameter to METADATA_ONLY, the list response includes: fleet
 * ID, Amazon Resource Name (ARN), creation time, and last modification time.
 */
export const ListResponseScopeListFleetsRequest = {
  MetadataOnly: "METADATA_ONLY",
} as const;
export type ListResponseScopeListFleetsRequest =
  | (typeof ListResponseScopeListFleetsRequest)[keyof typeof ListResponseScopeListFleetsRequest]
  | (string & {});

export const listResponseScopeListFleetsRequestSchema: EnumSchema<ListResponseScopeListFleetsRequest> =
  s.enumOf<ListResponseScopeListFleetsRequest>(ListResponseScopeListFleetsRequest);
