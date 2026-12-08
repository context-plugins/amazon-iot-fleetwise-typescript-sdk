import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type FormattedVss = {
  /** Provides the VSS in JSON format. */
  vssJson?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const formattedVssSchema: Schema<FormattedVss> = s.object<FormattedVss>(
  {
    vssJson: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
