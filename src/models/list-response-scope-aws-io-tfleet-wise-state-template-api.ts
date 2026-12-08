import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When you set the listResponseScope parameter to METADATA_ONLY, the list response includes: state
 * template ID, Amazon Resource Name (ARN), creation time, and last modification time.
 */
export const ListResponseScopeAwsIoTFleetWiseStateTemplateApi = {
  MetadataOnly: "METADATA_ONLY",
} as const;
export type ListResponseScopeAwsIoTFleetWiseStateTemplateApi =
  | (typeof ListResponseScopeAwsIoTFleetWiseStateTemplateApi)[keyof typeof ListResponseScopeAwsIoTFleetWiseStateTemplateApi]
  | (string & {});

export const listResponseScopeAwsIoTFleetWiseStateTemplateApiSchema: EnumSchema<ListResponseScopeAwsIoTFleetWiseStateTemplateApi> =
  s.enumOf<ListResponseScopeAwsIoTFleetWiseStateTemplateApi>(
    ListResponseScopeAwsIoTFleetWiseStateTemplateApi,
  );
