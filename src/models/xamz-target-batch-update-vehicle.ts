import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetBatchUpdateVehicle = {
  IoTAutobahnControlPlaneBatchUpdateVehicle: "IoTAutobahnControlPlane.BatchUpdateVehicle",
} as const;
export type XAmzTargetBatchUpdateVehicle =
  | (typeof XAmzTargetBatchUpdateVehicle)[keyof typeof XAmzTargetBatchUpdateVehicle]
  | (string & {});

export const xAmzTargetBatchUpdateVehicleSchema: EnumSchema<XAmzTargetBatchUpdateVehicle> =
  s.enumOf<XAmzTargetBatchUpdateVehicle>(XAmzTargetBatchUpdateVehicle);
