import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTypeSensorSchema, type DataTypeSensor } from "./data-type-sensor.js";

export type Sensor = {
  /**
   * The fully qualified name of the sensor. For example, the fully qualified name of a sensor might
   * be Vehicle.Body.Engine.Battery.
   */
  fullyQualifiedName: string;
  /** The specified data type of the sensor. */
  dataType: DataTypeSensor;
  /** A brief description of a sensor. */
  description?: string;
  /** The scientific unit of measurement for data collected by the sensor. */
  unit?: string;
  /** A list of possible values a sensor can take. */
  allowedValues?: string[];
  /** The specified possible minimum value of the sensor. */
  min?: number;
  /** The specified possible maximum value of the sensor. */
  max?: number;
  /** The deprecation message for the node or the branch that was moved or deleted. */
  deprecationMessage?: string;
  /** A comment in addition to the description. */
  comment?: string;
  /**
   * The fully qualified name of the struct node for a sensor if the data type of the actuator is
   * Struct or StructArray. For example, the struct fully qualified name of a sensor might be
   * Vehicle.ADAS.CameraStruct.
   */
  structFullyQualifiedName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sensorSchema: Schema<Sensor> = s.object<Sensor>(
  {
    fullyQualifiedName: s.string(),
    dataType: dataTypeSensorSchema,
    description: s.optional(s.string()),
    unit: s.optional(s.string()),
    allowedValues: s.optional(s.array(s.string())),
    min: s.optional(s.float64()),
    max: s.optional(s.float64()),
    deprecationMessage: s.optional(s.string()),
    comment: s.optional(s.string()),
    structFullyQualifiedName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
