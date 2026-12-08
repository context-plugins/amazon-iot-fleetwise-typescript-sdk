import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomDecodingInterface = {
  /** The name of the interface. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customDecodingInterfaceSchema: Schema<CustomDecodingInterface> =
  s.object<CustomDecodingInterface>(
    {
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
