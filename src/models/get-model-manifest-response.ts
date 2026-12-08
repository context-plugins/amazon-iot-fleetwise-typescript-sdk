import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusGetModelManifestResponseSchema,
  type StatusGetModelManifestResponse,
} from "./status-get-model-manifest-response.js";

export type GetModelManifestResponse = {
  /** The name of the vehicle model. */
  name: string;
  /** The Amazon Resource Name (ARN) of the vehicle model. */
  arn: string;
  /** A brief description of the vehicle model. */
  description?: string;
  /** The ARN of the signal catalog associated with the vehicle model. */
  signalCatalogArn?: string;
  /**
   * The state of the vehicle model. If the status is ACTIVE, the vehicle model can't be edited. You
   * can edit the vehicle model if the status is marked DRAFT.
   */
  status?: StatusGetModelManifestResponse;
  /**
   * The time the vehicle model was created, in seconds since epoch (January 1, 1970 at midnight UTC
   * time).
   */
  creationTime: Date;
  /** The last time the vehicle model was modified. */
  lastModificationTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getModelManifestResponseSchema: Schema<GetModelManifestResponse> =
  s.object<GetModelManifestResponse>(
    {
      name: s.string(),
      arn: s.string(),
      description: s.optional(s.string()),
      signalCatalogArn: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusGetModelManifestResponseSchema)),
      creationTime: s.dateTime(),
      lastModificationTime: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
