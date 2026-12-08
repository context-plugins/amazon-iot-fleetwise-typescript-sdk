import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusActiveSchema, type StatusActive } from "./status-active.js";

export type GetDecoderManifestResponse = {
  /** The name of the decoder manifest. */
  name: string;
  /** The Amazon Resource Name (ARN) of the decoder manifest. */
  arn: string;
  /** A brief description of the decoder manifest. */
  description?: string;
  /** The ARN of a vehicle model (model manifest) associated with the decoder manifest. */
  modelManifestArn?: string;
  /**
   * The state of the decoder manifest. If the status is ACTIVE, the decoder manifest can't be
   * edited. If the status is marked DRAFT, you can edit the decoder manifest.
   */
  status?: StatusActive;
  /**
   * The time the decoder manifest was created in seconds since epoch (January 1, 1970 at midnight
   * UTC time).
   */
  creationTime: Date;
  /**
   * The time the decoder manifest was last updated in seconds since epoch (January 1, 1970 at
   * midnight UTC time).
   */
  lastModificationTime: Date;
  /**
   * The detailed message for the decoder manifest. When a decoder manifest is in an INVALID status,
   * the message contains detailed reason and help information.
   */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDecoderManifestResponseSchema: Schema<GetDecoderManifestResponse> =
  s.object<GetDecoderManifestResponse>(
    {
      name: s.string(),
      arn: s.string(),
      description: s.optional(s.string()),
      modelManifestArn: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusActiveSchema)),
      creationTime: s.dateTime(),
      lastModificationTime: s.dateTime(),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
