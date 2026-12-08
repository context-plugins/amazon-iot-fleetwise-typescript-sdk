import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateTemplateUpdateStrategySchema,
  type StateTemplateUpdateStrategy,
} from "./state-template-update-strategy.js";

export type StateTemplateAssociation = {
  /** The unique ID of the state template. */
  identifier: string;
  /** Exactly one member is set. */
  stateTemplateUpdateStrategy: StateTemplateUpdateStrategy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stateTemplateAssociationSchema: Schema<StateTemplateAssociation> =
  s.object<StateTemplateAssociation>(
    {
      identifier: s.string(),
      stateTemplateUpdateStrategy: stateTemplateUpdateStrategySchema,
    },
    { additionalProperties: s.json() },
  );
