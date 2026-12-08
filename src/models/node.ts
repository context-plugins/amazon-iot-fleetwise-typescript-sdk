import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actuatorSchema, type Actuator } from "./actuator.js";
import { attributeSchema, type Attribute } from "./attribute.js";
import { branchSchema, type Branch } from "./branch.js";
import { customPropertySchema, type CustomProperty } from "./custom-property.js";
import { customStructSchema, type CustomStruct } from "./custom-struct.js";
import { sensorSchema, type Sensor } from "./sensor.js";

/** Exactly one member is set. */
export type Node = {
  branch?: Branch;
  sensor?: Sensor;
  actuator?: Actuator;
  attribute?: Attribute;
  struct?: CustomStruct;
  property?: CustomProperty;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nodeSchema: Schema<Node> = s.object<Node>(
  {
    branch: s.optional(s.lazy(() => branchSchema)),
    sensor: s.optional(s.lazy(() => sensorSchema)),
    actuator: s.optional(s.lazy(() => actuatorSchema)),
    attribute: s.optional(s.lazy(() => attributeSchema)),
    struct: s.optional(s.lazy(() => customStructSchema)),
    property: s.optional(s.lazy(() => customPropertySchema)),
  },
  { additionalProperties: s.json() },
);
