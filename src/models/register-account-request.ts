import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { iamResourcesSchema, type IamResources } from "./iam-resources.js";
import { timestreamResourcesSchema, type TimestreamResources } from "./timestream-resources.js";

export type RegisterAccountRequest = {
  timestreamResources?: TimestreamResources;
  iamResources?: IamResources;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerAccountRequestSchema: Schema<RegisterAccountRequest> = s.object<RegisterAccountRequest>(
  {
    timestreamResources: s.optional(s.lazy(() => timestreamResourcesSchema)),
    iamResources: s.optional(s.lazy(() => iamResourcesSchema)),
  },
  { additionalProperties: s.json() },
);
