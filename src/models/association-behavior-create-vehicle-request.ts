import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * An option to create a new Amazon Web Services IoT thing when creating a vehicle, or to validate
 * an existing Amazon Web Services IoT thing as a vehicle. Default:
 */
export const AssociationBehaviorCreateVehicleRequest = {
  CreateIotThing: "CreateIotThing",
  ValidateIotThingExists: "ValidateIotThingExists",
} as const;
export type AssociationBehaviorCreateVehicleRequest =
  | (typeof AssociationBehaviorCreateVehicleRequest)[keyof typeof AssociationBehaviorCreateVehicleRequest]
  | (string & {});

export const associationBehaviorCreateVehicleRequestSchema: EnumSchema<AssociationBehaviorCreateVehicleRequest> =
  s.enumOf<AssociationBehaviorCreateVehicleRequest>(AssociationBehaviorCreateVehicleRequest);
