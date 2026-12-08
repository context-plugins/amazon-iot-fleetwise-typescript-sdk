import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nodeCountsSchema, type NodeCounts } from "./node-counts.js";

export type GetSignalCatalogResponse = {
  /** The name of the signal catalog. */
  name: string;
  /** The Amazon Resource Name (ARN) of the signal catalog. */
  arn: string;
  /** A brief description of the signal catalog. */
  description?: string;
  nodeCounts?: NodeCounts;
  /**
   * The time the signal catalog was created in seconds since epoch (January 1, 1970 at midnight UTC
   * time).
   */
  creationTime: Date;
  /** The last time the signal catalog was modified. */
  lastModificationTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSignalCatalogResponseSchema: Schema<GetSignalCatalogResponse> =
  s.object<GetSignalCatalogResponse>(
    {
      name: s.string(),
      arn: s.string(),
      description: s.optional(s.string()),
      nodeCounts: s.optional(s.lazy(() => nodeCountsSchema)),
      creationTime: s.dateTime(),
      lastModificationTime: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
