import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * An option to create a new Amazon Web Services IoT thing when creating a vehicle, or to validate
 * an existing thing as a vehicle.
 */
export const AssociationBehavior = {
  CreateIotThing: "CreateIotThing",
  ValidateIotThingExists: "ValidateIotThingExists",
} as const;
export type AssociationBehavior =
  | (typeof AssociationBehavior)[keyof typeof AssociationBehavior]
  | (string & {});

export const associationBehaviorSchema: EnumSchema<AssociationBehavior> =
  s.enumOf<AssociationBehavior>(AssociationBehavior);
