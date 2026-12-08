import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When you set the listResponseScope parameter to METADATA_ONLY, the list response includes:
 * vehicle name, Amazon Resource Name (ARN), creation time, and last modification time.
 */
export const ListResponseScopeListVehiclesRequest = {
  MetadataOnly: "METADATA_ONLY",
} as const;
export type ListResponseScopeListVehiclesRequest =
  | (typeof ListResponseScopeListVehiclesRequest)[keyof typeof ListResponseScopeListVehiclesRequest]
  | (string & {});

export const listResponseScopeListVehiclesRequestSchema: EnumSchema<ListResponseScopeListVehiclesRequest> =
  s.enumOf<ListResponseScopeListVehiclesRequest>(ListResponseScopeListVehiclesRequest);
