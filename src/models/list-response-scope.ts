import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When you set the listResponseScope parameter to METADATA_ONLY, the list response includes:
 * campaign name, Amazon Resource Name (ARN), creation time, and last modification time.
 */
export const ListResponseScope = {
  MetadataOnly: "METADATA_ONLY",
} as const;
export type ListResponseScope = (typeof ListResponseScope)[keyof typeof ListResponseScope] | (string & {});

export const listResponseScopeSchema: EnumSchema<ListResponseScope> =
  s.enumOf<ListResponseScope>(ListResponseScope);
