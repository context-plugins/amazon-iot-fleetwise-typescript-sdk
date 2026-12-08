import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { signalFetchConfigSchema, type SignalFetchConfig } from "./signal-fetch-config.js";

export type SignalFetchInformation = {
  /** The fully qualified name of the signal to be fetched. */
  fullyQualifiedName: string;
  /** Exactly one member is set. */
  signalFetchConfig: SignalFetchConfig;
  /** The version of the condition language used. */
  conditionLanguageVersion?: number;
  /** The actions to be performed by the signal fetch. */
  actions: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const signalFetchInformationSchema: Schema<SignalFetchInformation> = s.object<SignalFetchInformation>(
  {
    fullyQualifiedName: s.string(),
    signalFetchConfig: signalFetchConfigSchema,
    conditionLanguageVersion: s.optional(s.int()),
    actions: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
