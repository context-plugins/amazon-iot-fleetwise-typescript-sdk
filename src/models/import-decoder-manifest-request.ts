import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkFileDefinitionSchema, type NetworkFileDefinition } from "./network-file-definition.js";

export type ImportDecoderManifestRequest = {
  /** The name of the decoder manifest to import. */
  name: string;
  /** The file to load into an Amazon Web Services account. */
  networkFileDefinitions: NetworkFileDefinition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importDecoderManifestRequestSchema: Schema<ImportDecoderManifestRequest> =
  s.object<ImportDecoderManifestRequest>(
    {
      name: s.string(),
      networkFileDefinitions: s.array(s.lazy(() => networkFileDefinitionSchema)),
    },
    { additionalProperties: s.json() },
  );
