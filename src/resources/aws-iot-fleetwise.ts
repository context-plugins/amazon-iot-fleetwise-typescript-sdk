import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAssociateVehicleFleetSchema,
  type XAmzTargetAssociateVehicleFleet,
} from "../models/xamz-target-associate-vehicle-fleet.js";
import {
  xAmzTargetBatchUpdateVehicleSchema,
  type XAmzTargetBatchUpdateVehicle,
} from "../models/xamz-target-batch-update-vehicle.js";
import {
  xAmzTargetCreateCampaignSchema,
  type XAmzTargetCreateCampaign,
} from "../models/xamz-target-create-campaign.js";
import {
  xAmzTargetCreateDecoderManifestSchema,
  type XAmzTargetCreateDecoderManifest,
} from "../models/xamz-target-create-decoder-manifest.js";
import {
  xAmzTargetCreateFleetSchema,
  type XAmzTargetCreateFleet,
} from "../models/xamz-target-create-fleet.js";
import {
  xAmzTargetCreateModelManifestSchema,
  type XAmzTargetCreateModelManifest,
} from "../models/xamz-target-create-model-manifest.js";
import {
  xAmzTargetCreateSignalCatalogSchema,
  type XAmzTargetCreateSignalCatalog,
} from "../models/xamz-target-create-signal-catalog.js";
import {
  xAmzTargetCreateVehicleSchema,
  type XAmzTargetCreateVehicle,
} from "../models/xamz-target-create-vehicle.js";
import {
  xAmzTargetDeleteCampaignSchema,
  type XAmzTargetDeleteCampaign,
} from "../models/xamz-target-delete-campaign.js";
import {
  xAmzTargetDeleteDecoderManifestSchema,
  type XAmzTargetDeleteDecoderManifest,
} from "../models/xamz-target-delete-decoder-manifest.js";
import {
  xAmzTargetDeleteFleetSchema,
  type XAmzTargetDeleteFleet,
} from "../models/xamz-target-delete-fleet.js";
import {
  xAmzTargetDeleteModelManifestSchema,
  type XAmzTargetDeleteModelManifest,
} from "../models/xamz-target-delete-model-manifest.js";
import {
  xAmzTargetDeleteSignalCatalogSchema,
  type XAmzTargetDeleteSignalCatalog,
} from "../models/xamz-target-delete-signal-catalog.js";
import {
  xAmzTargetDeleteVehicleSchema,
  type XAmzTargetDeleteVehicle,
} from "../models/xamz-target-delete-vehicle.js";
import {
  xAmzTargetDisassociateVehicleFleetSchema,
  type XAmzTargetDisassociateVehicleFleet,
} from "../models/xamz-target-disassociate-vehicle-fleet.js";
import {
  xAmzTargetGetCampaignSchema,
  type XAmzTargetGetCampaign,
} from "../models/xamz-target-get-campaign.js";
import {
  xAmzTargetGetDecoderManifestSchema,
  type XAmzTargetGetDecoderManifest,
} from "../models/xamz-target-get-decoder-manifest.js";
import { xAmzTargetGetFleetSchema, type XAmzTargetGetFleet } from "../models/xamz-target-get-fleet.js";
import {
  xAmzTargetGetLoggingOptionsSchema,
  type XAmzTargetGetLoggingOptions,
} from "../models/xamz-target-get-logging-options.js";
import {
  xAmzTargetGetModelManifestSchema,
  type XAmzTargetGetModelManifest,
} from "../models/xamz-target-get-model-manifest.js";
import {
  xAmzTargetGetRegisterAccountStatusSchema,
  type XAmzTargetGetRegisterAccountStatus,
} from "../models/xamz-target-get-register-account-status.js";
import {
  xAmzTargetGetSignalCatalogSchema,
  type XAmzTargetGetSignalCatalog,
} from "../models/xamz-target-get-signal-catalog.js";
import {
  xAmzTargetGetVehicleStatusSchema,
  type XAmzTargetGetVehicleStatus,
} from "../models/xamz-target-get-vehicle-status.js";
import { xAmzTargetGetVehicleSchema, type XAmzTargetGetVehicle } from "../models/xamz-target-get-vehicle.js";
import {
  xAmzTargetImportDecoderManifestSchema,
  type XAmzTargetImportDecoderManifest,
} from "../models/xamz-target-import-decoder-manifest.js";
import {
  xAmzTargetImportSignalCatalogSchema,
  type XAmzTargetImportSignalCatalog,
} from "../models/xamz-target-import-signal-catalog.js";
import {
  xAmzTargetListCampaignsSchema,
  type XAmzTargetListCampaigns,
} from "../models/xamz-target-list-campaigns.js";
import {
  xAmzTargetListDecoderManifestNetworkInterfacesSchema,
  type XAmzTargetListDecoderManifestNetworkInterfaces,
} from "../models/xamz-target-list-decoder-manifest-network-interfaces.js";
import {
  xAmzTargetListDecoderManifestSignalsSchema,
  type XAmzTargetListDecoderManifestSignals,
} from "../models/xamz-target-list-decoder-manifest-signals.js";
import {
  xAmzTargetListDecoderManifestsSchema,
  type XAmzTargetListDecoderManifests,
} from "../models/xamz-target-list-decoder-manifests.js";
import {
  xAmzTargetListFleetsForVehicleSchema,
  type XAmzTargetListFleetsForVehicle,
} from "../models/xamz-target-list-fleets-for-vehicle.js";
import { xAmzTargetListFleetsSchema, type XAmzTargetListFleets } from "../models/xamz-target-list-fleets.js";
import {
  xAmzTargetListModelManifestNodesSchema,
  type XAmzTargetListModelManifestNodes,
} from "../models/xamz-target-list-model-manifest-nodes.js";
import {
  xAmzTargetListModelManifestsSchema,
  type XAmzTargetListModelManifests,
} from "../models/xamz-target-list-model-manifests.js";
import {
  xAmzTargetListSignalCatalogNodesSchema,
  type XAmzTargetListSignalCatalogNodes,
} from "../models/xamz-target-list-signal-catalog-nodes.js";
import {
  xAmzTargetListSignalCatalogsSchema,
  type XAmzTargetListSignalCatalogs,
} from "../models/xamz-target-list-signal-catalogs.js";
import {
  xAmzTargetListTagsForResourceSchema,
  type XAmzTargetListTagsForResource,
} from "../models/xamz-target-list-tags-for-resource.js";
import {
  xAmzTargetListVehiclesInFleetSchema,
  type XAmzTargetListVehiclesInFleet,
} from "../models/xamz-target-list-vehicles-in-fleet.js";
import {
  xAmzTargetListVehiclesSchema,
  type XAmzTargetListVehicles,
} from "../models/xamz-target-list-vehicles.js";
import {
  xAmzTargetPutLoggingOptionsSchema,
  type XAmzTargetPutLoggingOptions,
} from "../models/xamz-target-put-logging-options.js";
import {
  xAmzTargetRegisterAccountSchema,
  type XAmzTargetRegisterAccount,
} from "../models/xamz-target-register-account.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import {
  xAmzTargetUpdateCampaignSchema,
  type XAmzTargetUpdateCampaign,
} from "../models/xamz-target-update-campaign.js";
import {
  xAmzTargetUpdateDecoderManifestSchema,
  type XAmzTargetUpdateDecoderManifest,
} from "../models/xamz-target-update-decoder-manifest.js";
import {
  xAmzTargetUpdateFleetSchema,
  type XAmzTargetUpdateFleet,
} from "../models/xamz-target-update-fleet.js";
import {
  xAmzTargetUpdateModelManifestSchema,
  type XAmzTargetUpdateModelManifest,
} from "../models/xamz-target-update-model-manifest.js";
import {
  xAmzTargetUpdateSignalCatalogSchema,
  type XAmzTargetUpdateSignalCatalog,
} from "../models/xamz-target-update-signal-catalog.js";
import {
  xAmzTargetUpdateVehicleSchema,
  type XAmzTargetUpdateVehicle,
} from "../models/xamz-target-update-vehicle.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class AwsIotFleetwise {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Vehicle Fleet
   *
   * @remarks
   * Adds, or associates, a vehicle with a fleet.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.AssociateVehicleFleetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associateVehicleFleet(
    request: AwsIotFleetwise.AssociateVehicleFleetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.AssociateVehicleFleetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AssociateVehicleFleet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAssociateVehicleFleetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.AssociateVehicleFleetError,
      },
      options,
    );
  }

  /**
   * Batch Create Vehicle
   *
   * @remarks
   * Creates a group, or batch, of vehicles. You must specify a decoder manifest and a vehicle model
   * (model manifest) for each vehicle. For more information, see Create multiple vehicles (AWS CLI)
   * in the Amazon Web Services IoT FleetWise Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.BatchCreateVehicleError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchCreateVehicle(
    request: AwsIotFleetwise.BatchCreateVehicleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.BatchCreateVehicleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchCreateVehicle"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.BatchCreateVehicleError,
      },
      options,
    );
  }

  /**
   * Batch Update Vehicle
   *
   * @remarks
   * Updates a group, or batch, of vehicles. You must specify a decoder manifest and a vehicle model
   * (model manifest) for each vehicle. For more information, see Update multiple vehicles (AWS CLI)
   * in the Amazon Web Services IoT FleetWise Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.BatchUpdateVehicleError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchUpdateVehicle(
    request: AwsIotFleetwise.BatchUpdateVehicleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.BatchUpdateVehicleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchUpdateVehicle"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetBatchUpdateVehicleSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.BatchUpdateVehicleError,
      },
      options,
    );
  }

  /**
   * Create Campaign
   *
   * @remarks
   * Creates an orchestration of data collection rules. The Amazon Web Services IoT FleetWise Edge
   * Agent software running in vehicles uses campaigns to decide how to collect and transfer data to
   * the cloud. You create campaigns in the cloud. After you or your team approve campaigns, Amazon
   * Web Services IoT FleetWise automatically deploys them to vehicles. For more information, see
   * Collect and transfer data with campaigns in the Amazon Web Services IoT FleetWise Developer
   * Guide. Access to certain Amazon Web Services IoT FleetWise features is currently gated. For
   * more information, see Amazon Web Services Region and feature availability in the Amazon Web
   * Services IoT FleetWise Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.CreateCampaignError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createCampaign(
    request: AwsIotFleetwise.CreateCampaignRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.CreateCampaignError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateCampaign"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateCampaignSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.CreateCampaignError,
      },
      options,
    );
  }

  /**
   * Create Decoder Manifest
   *
   * @remarks
   * Creates the decoder manifest associated with a model manifest. To create a decoder manifest,
   * the following must be true: Every signal decoder has a unique name. Each signal decoder is
   * associated with a network interface. Each network interface has a unique ID. The signal
   * decoders are specified in the model manifest.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.CreateDecoderManifestError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDecoderManifest(
    request: AwsIotFleetwise.CreateDecoderManifestRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.CreateDecoderManifestError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateDecoderManifest"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateDecoderManifestSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.CreateDecoderManifestError,
      },
      options,
    );
  }

  /**
   * Create Fleet
   *
   * @remarks
   * Creates a fleet that represents a group of vehicles. You must create both a signal catalog and
   * vehicles before you can create a fleet. For more information, see Fleets in the Amazon Web
   * Services IoT FleetWise Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.CreateFleetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createFleet(
    request: AwsIotFleetwise.CreateFleetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.CreateFleetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateFleet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateFleetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.CreateFleetError,
      },
      options,
    );
  }

  /**
   * Create Model Manifest
   *
   * @remarks
   * Creates a vehicle model (model manifest) that specifies signals (attributes, branches, sensors,
   * and actuators). For more information, see Vehicle models in the Amazon Web Services IoT
   * FleetWise Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.CreateModelManifestError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createModelManifest(
    request: AwsIotFleetwise.CreateModelManifestRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.CreateModelManifestError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateModelManifest"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateModelManifestSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.CreateModelManifestError,
      },
      options,
    );
  }

  /**
   * Create Signal Catalog
   *
   * @remarks
   * Creates a collection of standardized signals that can be reused to create vehicle models.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.CreateSignalCatalogError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createSignalCatalog(
    request: AwsIotFleetwise.CreateSignalCatalogRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.CreateSignalCatalogError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateSignalCatalog"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateSignalCatalogSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.CreateSignalCatalogError,
      },
      options,
    );
  }

  /**
   * Create Vehicle
   *
   * @remarks
   * Creates a vehicle, which is an instance of a vehicle model (model manifest). Vehicles created
   * from the same vehicle model consist of the same signals inherited from the vehicle model. If
   * you have an existing Amazon Web Services IoT thing, you can use Amazon Web Services IoT
   * FleetWise to create a vehicle and collect data from your thing. For more information, see
   * Create a vehicle (AWS CLI) in the Amazon Web Services IoT FleetWise Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.CreateVehicleApiError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createVehicle(
    request: AwsIotFleetwise.CreateVehicleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.CreateVehicleApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateVehicle"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateVehicleSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.CreateVehicleApiError,
      },
      options,
    );
  }

  /**
   * Delete Campaign
   *
   * @remarks
   * Deletes a data collection campaign. Deleting a campaign suspends all data collection and
   * removes it from any vehicles.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.DeleteCampaignError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteCampaign(
    request: AwsIotFleetwise.DeleteCampaignRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.DeleteCampaignError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteCampaign"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteCampaignSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.DeleteCampaignError,
      },
      options,
    );
  }

  /**
   * Delete Decoder Manifest
   *
   * @remarks
   * Deletes a decoder manifest. You can't delete a decoder manifest if it has vehicles associated
   * with it.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.DeleteDecoderManifestError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDecoderManifest(
    request: AwsIotFleetwise.DeleteDecoderManifestRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.DeleteDecoderManifestError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteDecoderManifest"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteDecoderManifestSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.DeleteDecoderManifestError,
      },
      options,
    );
  }

  /**
   * Delete Fleet
   *
   * @remarks
   * Deletes a fleet. Before you delete a fleet, all vehicles must be dissociated from the fleet.
   * For more information, see Delete a fleet (AWS CLI) in the Amazon Web Services IoT FleetWise
   * Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.DeleteFleetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteFleet(
    request: AwsIotFleetwise.DeleteFleetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.DeleteFleetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteFleet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteFleetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.DeleteFleetError,
      },
      options,
    );
  }

  /**
   * Delete Model Manifest
   *
   * @remarks
   * Deletes a vehicle model (model manifest).
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.DeleteModelManifestError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteModelManifest(
    request: AwsIotFleetwise.DeleteModelManifestRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.DeleteModelManifestError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteModelManifest"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteModelManifestSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.DeleteModelManifestError,
      },
      options,
    );
  }

  /**
   * Delete Signal Catalog
   *
   * @remarks
   * Deletes a signal catalog.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.DeleteSignalCatalogError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteSignalCatalog(
    request: AwsIotFleetwise.DeleteSignalCatalogRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.DeleteSignalCatalogError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteSignalCatalog"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteSignalCatalogSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.DeleteSignalCatalogError,
      },
      options,
    );
  }

  /**
   * Delete Vehicle
   *
   * @remarks
   * Deletes a vehicle and removes it from any campaigns.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.DeleteVehicleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteVehicle(
    request: AwsIotFleetwise.DeleteVehicleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.DeleteVehicleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteVehicle"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteVehicleSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.DeleteVehicleError,
      },
      options,
    );
  }

  /**
   * Disassociate Vehicle Fleet
   *
   * @remarks
   * Removes, or disassociates, a vehicle from a fleet. Disassociating a vehicle from a fleet
   * doesn't delete the vehicle.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.DisassociateVehicleFleetError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateVehicleFleet(
    request: AwsIotFleetwise.DisassociateVehicleFleetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.DisassociateVehicleFleetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisassociateVehicleFleet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDisassociateVehicleFleetSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.DisassociateVehicleFleetError,
      },
      options,
    );
  }

  /**
   * Get Campaign
   *
   * @remarks
   * Retrieves information about a campaign. Access to certain Amazon Web Services IoT FleetWise
   * features is currently gated. For more information, see Amazon Web Services Region and feature
   * availability in the Amazon Web Services IoT FleetWise Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.GetCampaignError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCampaign(
    request: AwsIotFleetwise.GetCampaignRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.GetCampaignError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetCampaign"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetCampaignSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.GetCampaignError,
      },
      options,
    );
  }

  /**
   * Get Decoder Manifest
   *
   * @remarks
   * Retrieves information about a created decoder manifest.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.GetDecoderManifestError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDecoderManifest(
    request: AwsIotFleetwise.GetDecoderManifestRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.GetDecoderManifestError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDecoderManifest"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetDecoderManifestSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.GetDecoderManifestError,
      },
      options,
    );
  }

  /**
   * Get Fleet
   *
   * @remarks
   * Retrieves information about a fleet.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.GetFleetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getFleet(
    request: AwsIotFleetwise.GetFleetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.GetFleetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetFleet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetFleetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.GetFleetError,
      },
      options,
    );
  }

  /**
   * Get Logging Options
   *
   * @remarks
   * Retrieves the logging options.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.GetLoggingOptionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLoggingOptions(
    request: AwsIotFleetwise.GetLoggingOptionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.GetLoggingOptionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetLoggingOptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetLoggingOptionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.GetLoggingOptionsError,
      },
      options,
    );
  }

  /**
   * Get Model Manifest
   *
   * @remarks
   * Retrieves information about a vehicle model (model manifest).
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.GetModelManifestError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getModelManifest(
    request: AwsIotFleetwise.GetModelManifestRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.GetModelManifestError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetModelManifest"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetModelManifestSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.GetModelManifestError,
      },
      options,
    );
  }

  /**
   * Get Register Account Status
   *
   * @remarks
   * Retrieves information about the status of registering your Amazon Web Services account, IAM,
   * and Amazon Timestream resources so that Amazon Web Services IoT FleetWise can transfer your
   * vehicle data to the Amazon Web Services Cloud. For more information, including step-by-step
   * procedures, see Setting up Amazon Web Services IoT FleetWise. This API operation doesn't
   * require input parameters.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.GetRegisterAccountStatusError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRegisterAccountStatus(
    request: AwsIotFleetwise.GetRegisterAccountStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.GetRegisterAccountStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetRegisterAccountStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetRegisterAccountStatusSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.GetRegisterAccountStatusError,
      },
      options,
    );
  }

  /**
   * Get Signal Catalog
   *
   * @remarks
   * Retrieves information about a signal catalog.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.GetSignalCatalogError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getSignalCatalog(
    request: AwsIotFleetwise.GetSignalCatalogRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.GetSignalCatalogError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetSignalCatalog"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetSignalCatalogSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.GetSignalCatalogError,
      },
      options,
    );
  }

  /**
   * Get Vehicle
   *
   * @remarks
   * Retrieves information about a vehicle.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.GetVehicleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getVehicle(
    request: AwsIotFleetwise.GetVehicleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.GetVehicleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetVehicle"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetVehicleSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.GetVehicleError,
      },
      options,
    );
  }

  /**
   * Get Vehicle Status
   *
   * @remarks
   * Retrieves information about the status of campaigns, decoder manifests, or state templates
   * associated with a vehicle.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.GetVehicleStatusError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getVehicleStatus(
    request: AwsIotFleetwise.GetVehicleStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.GetVehicleStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetVehicleStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetVehicleStatusSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.GetVehicleStatusError,
      },
      options,
    );
  }

  /**
   * Import Decoder Manifest
   *
   * @remarks
   * Creates a decoder manifest using your existing CAN DBC file from your local device. The CAN
   * signal name must be unique and not repeated across CAN message definitions in a .dbc file.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.ImportDecoderManifestError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  importDecoderManifest(
    request: AwsIotFleetwise.ImportDecoderManifestRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.ImportDecoderManifestError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ImportDecoderManifest"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetImportDecoderManifestSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.ImportDecoderManifestError,
      },
      options,
    );
  }

  /**
   * Import Signal Catalog
   *
   * @remarks
   * Creates a signal catalog using your existing VSS formatted content from your local device.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.ImportSignalCatalogError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  importSignalCatalog(
    request: AwsIotFleetwise.ImportSignalCatalogRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.ImportSignalCatalogError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ImportSignalCatalog"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetImportSignalCatalogSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.ImportSignalCatalogError,
      },
      options,
    );
  }

  /**
   * List Campaigns
   *
   * @remarks
   * Lists information about created campaigns. This API operation uses pagination. Specify the
   * nextToken parameter in the request to return more results.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.ListCampaignsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCampaigns(
    request: AwsIotFleetwise.ListCampaignsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.ListCampaignsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListCampaigns"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListCampaignsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.ListCampaignsError,
      },
      options,
    );
  }

  /**
   * List Decoder Manifest Network Interfaces
   *
   * @remarks
   * Lists the network interfaces specified in a decoder manifest. This API operation uses
   * pagination. Specify the nextToken parameter in the request to return more results.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.ListDecoderManifestNetworkInterfacesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDecoderManifestNetworkInterfaces(
    request: AwsIotFleetwise.ListDecoderManifestNetworkInterfacesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.ListDecoderManifestNetworkInterfacesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListDecoderManifestNetworkInterfaces"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListDecoderManifestNetworkInterfacesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.ListDecoderManifestNetworkInterfacesError,
      },
      options,
    );
  }

  /**
   * List Decoder Manifest Signals
   *
   * @remarks
   * A list of information about signal decoders specified in a decoder manifest. This API operation
   * uses pagination. Specify the nextToken parameter in the request to return more results.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.ListDecoderManifestSignalsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDecoderManifestSignals(
    request: AwsIotFleetwise.ListDecoderManifestSignalsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.ListDecoderManifestSignalsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListDecoderManifestSignals"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListDecoderManifestSignalsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.ListDecoderManifestSignalsError,
      },
      options,
    );
  }

  /**
   * List Decoder Manifests
   *
   * @remarks
   * Lists decoder manifests. This API operation uses pagination. Specify the nextToken parameter in
   * the request to return more results.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.ListDecoderManifestsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDecoderManifests(
    request: AwsIotFleetwise.ListDecoderManifestsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.ListDecoderManifestsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListDecoderManifests"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListDecoderManifestsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.ListDecoderManifestsError,
      },
      options,
    );
  }

  /**
   * List Fleets
   *
   * @remarks
   * Retrieves information for each created fleet in an Amazon Web Services account. This API
   * operation uses pagination. Specify the nextToken parameter in the request to return more
   * results.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.ListFleetsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listFleets(
    request: AwsIotFleetwise.ListFleetsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.ListFleetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListFleets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListFleetsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.ListFleetsError,
      },
      options,
    );
  }

  /**
   * List Fleets For Vehicle
   *
   * @remarks
   * Retrieves a list of IDs for all fleets that the vehicle is associated with. This API operation
   * uses pagination. Specify the nextToken parameter in the request to return more results.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.ListFleetsForVehicleError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listFleetsForVehicle(
    request: AwsIotFleetwise.ListFleetsForVehicleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.ListFleetsForVehicleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListFleetsForVehicle"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListFleetsForVehicleSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.ListFleetsForVehicleError,
      },
      options,
    );
  }

  /**
   * List Model Manifest Nodes
   *
   * @remarks
   * Lists information about nodes specified in a vehicle model (model manifest). This API operation
   * uses pagination. Specify the nextToken parameter in the request to return more results.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.ListModelManifestNodesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listModelManifestNodes(
    request: AwsIotFleetwise.ListModelManifestNodesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.ListModelManifestNodesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListModelManifestNodes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListModelManifestNodesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.ListModelManifestNodesError,
      },
      options,
    );
  }

  /**
   * List Model Manifests
   *
   * @remarks
   * Retrieves a list of vehicle models (model manifests). This API operation uses pagination.
   * Specify the nextToken parameter in the request to return more results.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.ListModelManifestsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listModelManifests(
    request: AwsIotFleetwise.ListModelManifestsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.ListModelManifestsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListModelManifests"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListModelManifestsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.ListModelManifestsError,
      },
      options,
    );
  }

  /**
   * List Signal Catalog Nodes
   *
   * @remarks
   * Lists of information about the signals (nodes) specified in a signal catalog. This API
   * operation uses pagination. Specify the nextToken parameter in the request to return more
   * results.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.ListSignalCatalogNodesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listSignalCatalogNodes(
    request: AwsIotFleetwise.ListSignalCatalogNodesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.ListSignalCatalogNodesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListSignalCatalogNodes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListSignalCatalogNodesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.ListSignalCatalogNodesError,
      },
      options,
    );
  }

  /**
   * List Signal Catalogs
   *
   * @remarks
   * Lists all the created signal catalogs in an Amazon Web Services account. You can use to list
   * information about each signal (node) specified in a signal catalog. This API operation uses
   * pagination. Specify the nextToken parameter in the request to return more results.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.ListSignalCatalogsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listSignalCatalogs(
    request: AwsIotFleetwise.ListSignalCatalogsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.ListSignalCatalogsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListSignalCatalogs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListSignalCatalogsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.ListSignalCatalogsError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Lists the tags (metadata) you have assigned to the resource.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.ListTagsForResourceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTagsForResource(
    request: AwsIotFleetwise.ListTagsForResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsForResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * List Vehicles
   *
   * @remarks
   * Retrieves a list of summaries of created vehicles. This API operation uses pagination. Specify
   * the nextToken parameter in the request to return more results.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.ListVehiclesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listVehicles(
    request: AwsIotFleetwise.ListVehiclesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.ListVehiclesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListVehicles"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListVehiclesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.ListVehiclesError,
      },
      options,
    );
  }

  /**
   * List Vehicles In Fleet
   *
   * @remarks
   * Retrieves a list of summaries of all vehicles associated with a fleet. This API operation uses
   * pagination. Specify the nextToken parameter in the request to return more results.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.ListVehiclesInFleetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listVehiclesInFleet(
    request: AwsIotFleetwise.ListVehiclesInFleetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.ListVehiclesInFleetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListVehiclesInFleet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListVehiclesInFleetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.ListVehiclesInFleetError,
      },
      options,
    );
  }

  /**
   * Put Logging Options
   *
   * @remarks
   * Creates or updates the logging option.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.PutLoggingOptionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putLoggingOptions(
    request: AwsIotFleetwise.PutLoggingOptionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.PutLoggingOptionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutLoggingOptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutLoggingOptionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.PutLoggingOptionsError,
      },
      options,
    );
  }

  /**
   * Register Account
   *
   * @remarks
   * This API operation contains deprecated parameters. Register your account again without the
   * Timestream resources parameter so that Amazon Web Services IoT FleetWise can remove the
   * Timestream metadata stored. You should then pass the data destination into the CreateCampaign
   * API operation. You must delete any existing campaigns that include an empty data destination
   * before you register your account again. For more information, see the DeleteCampaign API
   * operation. If you want to delete the Timestream inline policy from the service-linked role,
   * such as to mitigate an overly permissive policy, you must first delete any existing campaigns.
   * Then delete the service-linked role and register your account again to enable CloudWatch
   * metrics. For more information, see DeleteServiceLinkedRole in the Identity and Access
   * Management API Reference. Registers your Amazon Web Services account, IAM, and Amazon
   * Timestream resources so Amazon Web Services IoT FleetWise can transfer your vehicle data to the
   * Amazon Web Services Cloud. For more information, including step-by-step procedures, see Setting
   * up Amazon Web Services IoT FleetWise. An Amazon Web Services account is not the same thing as a
   * "user." A
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.RegisterAccountError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  registerAccount(
    request: AwsIotFleetwise.RegisterAccountRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.RegisterAccountError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RegisterAccount"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRegisterAccountSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.RegisterAccountError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Adds to or modifies the tags of the given resource. Tags are metadata which can be used to
   * manage a resource.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.TagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  tagResource(
    request: AwsIotFleetwise.TagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.TagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes the given tags (metadata) from the resource.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.UntagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  untagResource(
    request: AwsIotFleetwise.UntagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.UntagResourceError,
      },
      options,
    );
  }

  /**
   * Update Campaign
   *
   * @remarks
   * Updates a campaign.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.UpdateCampaignError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateCampaign(
    request: AwsIotFleetwise.UpdateCampaignRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.UpdateCampaignError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateCampaign"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateCampaignSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.UpdateCampaignError,
      },
      options,
    );
  }

  /**
   * Update Decoder Manifest
   *
   * @remarks
   * Updates a decoder manifest. A decoder manifest can only be updated when the status is DRAFT.
   * Only ACTIVE decoder manifests can be associated with vehicles.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.UpdateDecoderManifestError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDecoderManifest(
    request: AwsIotFleetwise.UpdateDecoderManifestRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.UpdateDecoderManifestError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateDecoderManifest"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateDecoderManifestSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.UpdateDecoderManifestError,
      },
      options,
    );
  }

  /**
   * Update Fleet
   *
   * @remarks
   * Updates the description of an existing fleet.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.UpdateFleetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateFleet(
    request: AwsIotFleetwise.UpdateFleetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.UpdateFleetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateFleet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateFleetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.UpdateFleetError,
      },
      options,
    );
  }

  /**
   * Update Model Manifest
   *
   * @remarks
   * Updates a vehicle model (model manifest). If created vehicles are associated with a vehicle
   * model, it can't be updated.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.UpdateModelManifestError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateModelManifest(
    request: AwsIotFleetwise.UpdateModelManifestRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.UpdateModelManifestError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateModelManifest"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateModelManifestSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.UpdateModelManifestError,
      },
      options,
    );
  }

  /**
   * Update Signal Catalog
   *
   * @remarks
   * Updates a signal catalog.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.UpdateSignalCatalogError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateSignalCatalog(
    request: AwsIotFleetwise.UpdateSignalCatalogRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.UpdateSignalCatalogError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateSignalCatalog"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateSignalCatalogSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.UpdateSignalCatalogError,
      },
      options,
    );
  }

  /**
   * Update Vehicle
   *
   * @remarks
   * Updates a vehicle. Access to certain Amazon Web Services IoT FleetWise features is currently
   * gated. For more information, see Amazon Web Services Region and feature availability in the
   * Amazon Web Services IoT FleetWise Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsIotFleetwise.UpdateVehicleApiError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotFleetwiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateVehicle(
    request: AwsIotFleetwise.UpdateVehicleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsIotFleetwise.UpdateVehicleApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateVehicle"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateVehicleSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsIotFleetwise.UpdateVehicleApiError,
      },
      options,
    );
  }
}

export namespace AwsIotFleetwise {
  export type AssociateVehicleFleetRequestParams = {
    xAmzTarget: XAmzTargetAssociateVehicleFleet;
  };

  export class AssociateVehicleFleetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateVehicleFleetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type BatchCreateVehicleRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class BatchCreateVehicleError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchCreateVehicleError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type BatchUpdateVehicleRequestParams = {
    xAmzTarget: XAmzTargetBatchUpdateVehicle;
  };

  export class BatchUpdateVehicleError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchUpdateVehicleError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type CreateCampaignRequestParams = {
    xAmzTarget: XAmzTargetCreateCampaign;
  };

  export class CreateCampaignError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCampaignError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateDecoderManifestRequestParams = {
    xAmzTarget: XAmzTargetCreateDecoderManifest;
  };

  export class CreateDecoderManifestError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDecoderManifestError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateFleetRequestParams = {
    xAmzTarget: XAmzTargetCreateFleet;
  };

  export class CreateFleetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateFleetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type CreateModelManifestRequestParams = {
    xAmzTarget: XAmzTargetCreateModelManifest;
  };

  export class CreateModelManifestError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateModelManifestError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateSignalCatalogRequestParams = {
    xAmzTarget: XAmzTargetCreateSignalCatalog;
  };

  export class CreateSignalCatalogError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSignalCatalogError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateVehicleRequestParams = {
    xAmzTarget: XAmzTargetCreateVehicle;
  };

  export class CreateVehicleApiError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateVehicleApiError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteCampaignRequestParams = {
    xAmzTarget: XAmzTargetDeleteCampaign;
  };

  export class DeleteCampaignError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCampaignError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDecoderManifestRequestParams = {
    xAmzTarget: XAmzTargetDeleteDecoderManifest;
  };

  export class DeleteDecoderManifestError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDecoderManifestError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteFleetRequestParams = {
    xAmzTarget: XAmzTargetDeleteFleet;
  };

  export class DeleteFleetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFleetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteModelManifestRequestParams = {
    xAmzTarget: XAmzTargetDeleteModelManifest;
  };

  export class DeleteModelManifestError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteModelManifestError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteSignalCatalogRequestParams = {
    xAmzTarget: XAmzTargetDeleteSignalCatalog;
  };

  export class DeleteSignalCatalogError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSignalCatalogError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteVehicleRequestParams = {
    xAmzTarget: XAmzTargetDeleteVehicle;
  };

  export class DeleteVehicleError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteVehicleError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DisassociateVehicleFleetRequestParams = {
    xAmzTarget: XAmzTargetDisassociateVehicleFleet;
  };

  export class DisassociateVehicleFleetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateVehicleFleetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetCampaignRequestParams = {
    xAmzTarget: XAmzTargetGetCampaign;
  };

  export class GetCampaignError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCampaignError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetDecoderManifestRequestParams = {
    xAmzTarget: XAmzTargetGetDecoderManifest;
  };

  export class GetDecoderManifestError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDecoderManifestError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetFleetRequestParams = {
    xAmzTarget: XAmzTargetGetFleet;
  };

  export class GetFleetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFleetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetLoggingOptionsRequest = {
    xAmzTarget: XAmzTargetGetLoggingOptions;
  };

  export class GetLoggingOptionsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLoggingOptionsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetModelManifestRequestParams = {
    xAmzTarget: XAmzTargetGetModelManifest;
  };

  export class GetModelManifestError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetModelManifestError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetRegisterAccountStatusRequest = {
    xAmzTarget: XAmzTargetGetRegisterAccountStatus;
  };

  export class GetRegisterAccountStatusError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRegisterAccountStatusError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetSignalCatalogRequestParams = {
    xAmzTarget: XAmzTargetGetSignalCatalog;
  };

  export class GetSignalCatalogError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSignalCatalogError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetVehicleRequestParams = {
    xAmzTarget: XAmzTargetGetVehicle;
  };

  export class GetVehicleError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetVehicleError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetVehicleStatusRequestParams = {
    xAmzTarget: XAmzTargetGetVehicleStatus;
  };

  export class GetVehicleStatusError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetVehicleStatusError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ImportDecoderManifestRequestParams = {
    xAmzTarget: XAmzTargetImportDecoderManifest;
  };

  export class ImportDecoderManifestError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ImportDecoderManifestError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ImportSignalCatalogRequestParams = {
    xAmzTarget: XAmzTargetImportSignalCatalog;
  };

  export class ImportSignalCatalogError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ImportSignalCatalogError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListCampaignsRequestParams = {
    xAmzTarget: XAmzTargetListCampaigns;
  };

  export class ListCampaignsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCampaignsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListDecoderManifestNetworkInterfacesRequestParams = {
    xAmzTarget: XAmzTargetListDecoderManifestNetworkInterfaces;
  };

  export class ListDecoderManifestNetworkInterfacesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDecoderManifestNetworkInterfacesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListDecoderManifestSignalsRequestParams = {
    xAmzTarget: XAmzTargetListDecoderManifestSignals;
  };

  export class ListDecoderManifestSignalsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDecoderManifestSignalsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListDecoderManifestsRequestParams = {
    xAmzTarget: XAmzTargetListDecoderManifests;
  };

  export class ListDecoderManifestsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDecoderManifestsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListFleetsRequestParams = {
    xAmzTarget: XAmzTargetListFleets;
  };

  export class ListFleetsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFleetsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListFleetsForVehicleRequestParams = {
    xAmzTarget: XAmzTargetListFleetsForVehicle;
  };

  export class ListFleetsForVehicleError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFleetsForVehicleError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListModelManifestNodesRequestParams = {
    xAmzTarget: XAmzTargetListModelManifestNodes;
  };

  export class ListModelManifestNodesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListModelManifestNodesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListModelManifestsRequestParams = {
    xAmzTarget: XAmzTargetListModelManifests;
  };

  export class ListModelManifestsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListModelManifestsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListSignalCatalogNodesRequestParams = {
    xAmzTarget: XAmzTargetListSignalCatalogNodes;
  };

  export class ListSignalCatalogNodesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSignalCatalogNodesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListSignalCatalogsRequestParams = {
    xAmzTarget: XAmzTargetListSignalCatalogs;
  };

  export class ListSignalCatalogsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSignalCatalogsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResourceRequestParams = {
    xAmzTarget: XAmzTargetListTagsForResource;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListVehiclesRequestParams = {
    xAmzTarget: XAmzTargetListVehicles;
  };

  export class ListVehiclesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListVehiclesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListVehiclesInFleetRequestParams = {
    xAmzTarget: XAmzTargetListVehiclesInFleet;
  };

  export class ListVehiclesInFleetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListVehiclesInFleetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutLoggingOptionsRequestParams = {
    xAmzTarget: XAmzTargetPutLoggingOptions;
  };

  export class PutLoggingOptionsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutLoggingOptionsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type RegisterAccountRequestParams = {
    xAmzTarget: XAmzTargetRegisterAccount;
  };

  export class RegisterAccountError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterAccountError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequestParams = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UntagResourceRequestParams = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateCampaignRequestParams = {
    xAmzTarget: XAmzTargetUpdateCampaign;
  };

  export class UpdateCampaignError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCampaignError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateDecoderManifestRequestParams = {
    xAmzTarget: XAmzTargetUpdateDecoderManifest;
  };

  export class UpdateDecoderManifestError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDecoderManifestError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateFleetRequestParams = {
    xAmzTarget: XAmzTargetUpdateFleet;
  };

  export class UpdateFleetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFleetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateModelManifestRequestParams = {
    xAmzTarget: XAmzTargetUpdateModelManifest;
  };

  export class UpdateModelManifestError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateModelManifestError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UpdateSignalCatalogRequestParams = {
    xAmzTarget: XAmzTargetUpdateSignalCatalog;
  };

  export class UpdateSignalCatalogError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSignalCatalogError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UpdateVehicleRequestParams = {
    xAmzTarget: XAmzTargetUpdateVehicle;
  };

  export class UpdateVehicleApiError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateVehicleApiError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
