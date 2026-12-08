import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The method the specified attributes will update the existing attributes on the vehicle.
 * UseOverwite to replace the vehicle attributes with the specified attributes. Or use Merge to
 * combine all attributes. This is required if attributes are present in the input.
 */
export const AttributeUpdateMode = {
  Overwrite: "Overwrite",
  Merge: "Merge",
} as const;
export type AttributeUpdateMode =
  | (typeof AttributeUpdateMode)[keyof typeof AttributeUpdateMode]
  | (string & {});

export const attributeUpdateModeSchema: EnumSchema<AttributeUpdateMode> =
  s.enumOf<AttributeUpdateMode>(AttributeUpdateMode);
