import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { structuredMessageSchema, type StructuredMessage } from "./structured-message.js";

export type MessageSignal = {
  /** The topic name for the message signal. It corresponds to topics in ROS 2. */
  topicName: string;
  /** Exactly one member is set. */
  structuredMessage: StructuredMessage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messageSignalSchema: Schema<MessageSignal> = s.object<MessageSignal>(
  {
    topicName: s.string(),
    structuredMessage: structuredMessageSchema,
  },
  { additionalProperties: s.json() },
);
