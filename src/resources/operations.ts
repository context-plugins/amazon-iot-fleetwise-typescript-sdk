import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsIoTFleetWiseOperationsApiSchema,
  type XAmzTargetAwsIoTFleetWiseOperationsApi,
} from "../models/xamz-target-aws-io-tfleet-wise-operations-api.js";
import {
  xAmzTargetPutEncryptionConfigurationSchema,
  type XAmzTargetPutEncryptionConfiguration,
} from "../models/xamz-target-put-encryption-configuration.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Encryption Configuration
   *
   * @remarks
   * Retrieves the encryption configuration for resources and data in Amazon Web Services IoT
   * FleetWise.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetEncryptionConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEncryptionConfiguration(
    request: Operations.GetEncryptionConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetEncryptionConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetEncryptionConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsIoTFleetWiseOperationsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetEncryptionConfigurationError,
      },
      options,
    );
  }

  /**
   * Put Encryption Configuration
   *
   * @remarks
   * Creates or updates the encryption configuration. Amazon Web Services IoT FleetWise can encrypt
   * your data and resources using an Amazon Web Services managed key. Or, you can use a KMS key
   * that you own and manage. For more information, see Data encryption in the Amazon Web Services
   * IoT FleetWise Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutEncryptionConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putEncryptionConfiguration(
    request: Operations.PutEncryptionConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutEncryptionConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutEncryptionConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutEncryptionConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutEncryptionConfigurationError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type GetEncryptionConfigurationRequest = {
    xAmzTarget: XAmzTargetAwsIoTFleetWiseOperationsApi;
  };

  export class GetEncryptionConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEncryptionConfigurationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutEncryptionConfigurationRequestParams = {
    xAmzTarget: XAmzTargetPutEncryptionConfiguration;
  };

  export class PutEncryptionConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutEncryptionConfigurationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
