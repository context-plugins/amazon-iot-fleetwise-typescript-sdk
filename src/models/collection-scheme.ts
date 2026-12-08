import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conditionBasedCollectionSchemeSchema,
  type ConditionBasedCollectionScheme,
} from "./condition-based-collection-scheme.js";
import {
  timeBasedCollectionSchemeSchema,
  type TimeBasedCollectionScheme,
} from "./time-based-collection-scheme.js";

/** Exactly one member is set. */
export type CollectionScheme = {
  timeBasedCollectionScheme?: TimeBasedCollectionScheme;
  conditionBasedCollectionScheme?: ConditionBasedCollectionScheme;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collectionSchemeSchema: Schema<CollectionScheme> = s.object<CollectionScheme>(
  {
    timeBasedCollectionScheme: s.optional(s.lazy(() => timeBasedCollectionSchemeSchema)),
    conditionBasedCollectionScheme: s.optional(s.lazy(() => conditionBasedCollectionSchemeSchema)),
  },
  { additionalProperties: s.json() },
);
