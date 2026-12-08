import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  periodicStateTemplateUpdateStrategySchema,
  type PeriodicStateTemplateUpdateStrategy,
} from "./periodic-state-template-update-strategy.js";

/** Exactly one member is set. */
export type StateTemplateUpdateStrategy = {
  periodic?: PeriodicStateTemplateUpdateStrategy;
  onChange?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stateTemplateUpdateStrategySchema: Schema<StateTemplateUpdateStrategy> =
  s.object<StateTemplateUpdateStrategy>(
    {
      periodic: s.optional(s.lazy(() => periodicStateTemplateUpdateStrategySchema)),
      onChange: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
