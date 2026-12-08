import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsIoTFleetWiseStateTemplateApiSchema,
  type XAmzTargetAwsIoTFleetWiseStateTemplateApi,
} from "../models/xamz-target-aws-io-tfleet-wise-state-template-api.js";
import {
  xAmzTargetDeleteStateTemplateSchema,
  type XAmzTargetDeleteStateTemplate,
} from "../models/xamz-target-delete-state-template.js";
import {
  xAmzTargetGetStateTemplateSchema,
  type XAmzTargetGetStateTemplate,
} from "../models/xamz-target-get-state-template.js";
import {
  xAmzTargetListStateTemplatesSchema,
  type XAmzTargetListStateTemplates,
} from "../models/xamz-target-list-state-templates.js";
import {
  xAmzTargetUpdateStateTemplateSchema,
  type XAmzTargetUpdateStateTemplate,
} from "../models/xamz-target-update-state-template.js";
import type { Servers } from "../servers.js";

export class StateTemplate {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create State Template
   *
   * @remarks
   * Creates a state template. State templates contain state properties, which are signals that
   * belong to a signal catalog that is synchronized between the Amazon Web Services IoT FleetWise
   * Edge and the Amazon Web Services Cloud. Access to certain Amazon Web Services IoT FleetWise
   * features is currently gated. For more information, see Amazon Web Services Region and feature
   * availability in the Amazon Web Services IoT FleetWise Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link StateTemplate.CreateStateTemplateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createStateTemplate(
    request: StateTemplate.CreateStateTemplateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, StateTemplate.CreateStateTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateStateTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsIoTFleetWiseStateTemplateApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StateTemplate.CreateStateTemplateError,
      },
      options,
    );
  }

  /**
   * Delete State Template
   *
   * @remarks
   * Deletes a state template.
   *
   * @returns Success
   *
   * @throws {@link StateTemplate.DeleteStateTemplateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteStateTemplate(
    request: StateTemplate.DeleteStateTemplateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, StateTemplate.DeleteStateTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteStateTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteStateTemplateSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StateTemplate.DeleteStateTemplateError,
      },
      options,
    );
  }

  /**
   * Get State Template
   *
   * @remarks
   * Retrieves information about a state template. Access to certain Amazon Web Services IoT
   * FleetWise features is currently gated. For more information, see Amazon Web Services Region and
   * feature availability in the Amazon Web Services IoT FleetWise Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link StateTemplate.GetStateTemplateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getStateTemplate(
    request: StateTemplate.GetStateTemplateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, StateTemplate.GetStateTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetStateTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetStateTemplateSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StateTemplate.GetStateTemplateError,
      },
      options,
    );
  }

  /**
   * List State Templates
   *
   * @remarks
   * Lists information about created state templates. Access to certain Amazon Web Services IoT
   * FleetWise features is currently gated. For more information, see Amazon Web Services Region and
   * feature availability in the Amazon Web Services IoT FleetWise Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link StateTemplate.ListStateTemplatesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listStateTemplates(
    request: StateTemplate.ListStateTemplatesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, StateTemplate.ListStateTemplatesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListStateTemplates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListStateTemplatesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StateTemplate.ListStateTemplatesError,
      },
      options,
    );
  }

  /**
   * Update State Template
   *
   * @remarks
   * Updates a state template. Access to certain Amazon Web Services IoT FleetWise features is
   * currently gated. For more information, see Amazon Web Services Region and feature availability
   * in the Amazon Web Services IoT FleetWise Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link StateTemplate.UpdateStateTemplateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateStateTemplate(
    request: StateTemplate.UpdateStateTemplateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, StateTemplate.UpdateStateTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateStateTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateStateTemplateSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StateTemplate.UpdateStateTemplateError,
      },
      options,
    );
  }
}

export namespace StateTemplate {
  export type CreateStateTemplateRequestParams = {
    xAmzTarget: XAmzTargetAwsIoTFleetWiseStateTemplateApi;
  };

  export class CreateStateTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateStateTemplateError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteStateTemplateRequestParams = {
    xAmzTarget: XAmzTargetDeleteStateTemplate;
  };

  export class DeleteStateTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteStateTemplateError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetStateTemplateRequestParams = {
    xAmzTarget: XAmzTargetGetStateTemplate;
  };

  export class GetStateTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetStateTemplateError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListStateTemplatesRequestParams = {
    xAmzTarget: XAmzTargetListStateTemplates;
  };

  export class ListStateTemplatesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListStateTemplatesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateStateTemplateRequestParams = {
    xAmzTarget: XAmzTargetUpdateStateTemplate;
  };

  export class UpdateStateTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateStateTemplateError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
