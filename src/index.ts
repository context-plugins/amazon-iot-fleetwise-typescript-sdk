export { AmazonIotFleetwiseClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { AwsIotFleetwise } from "./resources/aws-iot-fleetwise.js";
export { Operations } from "./resources/operations.js";
export { StateTemplate } from "./resources/state-template.js";

export { accessDeniedExceptionSchema, type AccessDeniedException } from "./models/access-denied-exception.js";
export {
  accessDeniedExceptionErrorSchema,
  type AccessDeniedExceptionError,
} from "./models/access-denied-exception-error.js";
export { AccountStatus, accountStatusSchema } from "./models/account-status.js";
export { Action, actionSchema } from "./models/action.js";
export { actuatorSchema, type Actuator } from "./models/actuator.js";
export {
  associateVehicleFleetRequestSchema,
  type AssociateVehicleFleetRequest,
} from "./models/associate-vehicle-fleet-request.js";
export { AssociationBehavior, associationBehaviorSchema } from "./models/association-behavior.js";
export {
  AssociationBehaviorCreateVehicleRequest,
  associationBehaviorCreateVehicleRequestSchema,
} from "./models/association-behavior-create-vehicle-request.js";
export { attributeSchema, type Attribute } from "./models/attribute.js";
export { AttributeUpdateMode, attributeUpdateModeSchema } from "./models/attribute-update-mode.js";
export {
  batchCreateVehicleRequestSchema,
  type BatchCreateVehicleRequest,
} from "./models/batch-create-vehicle-request.js";
export {
  batchCreateVehicleResponseSchema,
  type BatchCreateVehicleResponse,
} from "./models/batch-create-vehicle-response.js";
export {
  batchUpdateVehicleRequestSchema,
  type BatchUpdateVehicleRequest,
} from "./models/batch-update-vehicle-request.js";
export {
  batchUpdateVehicleResponseSchema,
  type BatchUpdateVehicleResponse,
} from "./models/batch-update-vehicle-response.js";
export { branchSchema, type Branch } from "./models/branch.js";
export { campaignSummarySchema, type CampaignSummary } from "./models/campaign-summary.js";
export { canDbcDefinitionSchema, type CanDbcDefinition } from "./models/can-dbc-definition.js";
export { canInterfaceSchema, type CanInterface } from "./models/can-interface.js";
export { canSignalSchema, type CanSignal } from "./models/can-signal.js";
export {
  cloudWatchLogDeliveryOptionsSchema,
  type CloudWatchLogDeliveryOptions,
} from "./models/cloud-watch-log-delivery-options.js";
export { collectionSchemeSchema, type CollectionScheme } from "./models/collection-scheme.js";
export { Compression, compressionSchema } from "./models/compression.js";
export {
  CompressionGetCampaignResponse,
  compressionGetCampaignResponseSchema,
} from "./models/compression-get-campaign-response.js";
export {
  conditionBasedCollectionSchemeSchema,
  type ConditionBasedCollectionScheme,
} from "./models/condition-based-collection-scheme.js";
export {
  conditionBasedSignalFetchConfigSchema,
  type ConditionBasedSignalFetchConfig,
} from "./models/condition-based-signal-fetch-config.js";
export { conflictExceptionSchema, type ConflictException } from "./models/conflict-exception.js";
export {
  conflictExceptionErrorSchema,
  type ConflictExceptionError,
} from "./models/conflict-exception-error.js";
export { createCampaignRequestSchema, type CreateCampaignRequest } from "./models/create-campaign-request.js";
export {
  createCampaignResponseSchema,
  type CreateCampaignResponse,
} from "./models/create-campaign-response.js";
export {
  createDecoderManifestRequestSchema,
  type CreateDecoderManifestRequest,
} from "./models/create-decoder-manifest-request.js";
export {
  createDecoderManifestResponseSchema,
  type CreateDecoderManifestResponse,
} from "./models/create-decoder-manifest-response.js";
export { createFleetRequestSchema, type CreateFleetRequest } from "./models/create-fleet-request.js";
export { createFleetResponseSchema, type CreateFleetResponse } from "./models/create-fleet-response.js";
export {
  createModelManifestRequestSchema,
  type CreateModelManifestRequest,
} from "./models/create-model-manifest-request.js";
export {
  createModelManifestResponseSchema,
  type CreateModelManifestResponse,
} from "./models/create-model-manifest-response.js";
export {
  createSignalCatalogRequestSchema,
  type CreateSignalCatalogRequest,
} from "./models/create-signal-catalog-request.js";
export {
  createSignalCatalogResponseSchema,
  type CreateSignalCatalogResponse,
} from "./models/create-signal-catalog-response.js";
export {
  createStateTemplateRequestSchema,
  type CreateStateTemplateRequest,
} from "./models/create-state-template-request.js";
export {
  createStateTemplateResponseSchema,
  type CreateStateTemplateResponse,
} from "./models/create-state-template-response.js";
export { createVehicleErrorSchema, type CreateVehicleError } from "./models/create-vehicle-error.js";
export { createVehicleRequestSchema, type CreateVehicleRequest } from "./models/create-vehicle-request.js";
export {
  createVehicleRequestItemSchema,
  type CreateVehicleRequestItem,
} from "./models/create-vehicle-request-item.js";
export { createVehicleResponseSchema, type CreateVehicleResponse } from "./models/create-vehicle-response.js";
export {
  createVehicleResponseItemSchema,
  type CreateVehicleResponseItem,
} from "./models/create-vehicle-response-item.js";
export {
  customDecodingInterfaceSchema,
  type CustomDecodingInterface,
} from "./models/custom-decoding-interface.js";
export { customDecodingSignalSchema, type CustomDecodingSignal } from "./models/custom-decoding-signal.js";
export { customPropertySchema, type CustomProperty } from "./models/custom-property.js";
export { customStructSchema, type CustomStruct } from "./models/custom-struct.js";
export { dataDestinationConfigSchema, type DataDestinationConfig } from "./models/data-destination-config.js";
export { DataEncoding, dataEncodingSchema } from "./models/data-encoding.js";
export { DataFormat, dataFormatSchema } from "./models/data-format.js";
export { dataPartitionSchema, type DataPartition } from "./models/data-partition.js";
export {
  dataPartitionStorageOptionsSchema,
  type DataPartitionStorageOptions,
} from "./models/data-partition-storage-options.js";
export {
  dataPartitionUploadOptionsSchema,
  type DataPartitionUploadOptions,
} from "./models/data-partition-upload-options.js";
export { DataType, dataTypeSchema } from "./models/data-type.js";
export { DataTypeAttribute, dataTypeAttributeSchema } from "./models/data-type-attribute.js";
export { DataTypeCustomProperty, dataTypeCustomPropertySchema } from "./models/data-type-custom-property.js";
export { DataTypeSensor, dataTypeSensorSchema } from "./models/data-type-sensor.js";
export {
  decoderManifestSummarySchema,
  type DecoderManifestSummary,
} from "./models/decoder-manifest-summary.js";
export {
  decoderManifestValidationExceptionSchema,
  type DecoderManifestValidationException,
} from "./models/decoder-manifest-validation-exception.js";
export {
  decoderManifestValidationExceptionErrorSchema,
  type DecoderManifestValidationExceptionError,
} from "./models/decoder-manifest-validation-exception-error.js";
export {
  DefaultForUnmappedSignals,
  defaultForUnmappedSignalsSchema,
} from "./models/default-for-unmapped-signals.js";
export { deleteCampaignRequestSchema, type DeleteCampaignRequest } from "./models/delete-campaign-request.js";
export {
  deleteCampaignResponseSchema,
  type DeleteCampaignResponse,
} from "./models/delete-campaign-response.js";
export {
  deleteDecoderManifestRequestSchema,
  type DeleteDecoderManifestRequest,
} from "./models/delete-decoder-manifest-request.js";
export {
  deleteDecoderManifestResponseSchema,
  type DeleteDecoderManifestResponse,
} from "./models/delete-decoder-manifest-response.js";
export { deleteFleetRequestSchema, type DeleteFleetRequest } from "./models/delete-fleet-request.js";
export { deleteFleetResponseSchema, type DeleteFleetResponse } from "./models/delete-fleet-response.js";
export {
  deleteModelManifestRequestSchema,
  type DeleteModelManifestRequest,
} from "./models/delete-model-manifest-request.js";
export {
  deleteModelManifestResponseSchema,
  type DeleteModelManifestResponse,
} from "./models/delete-model-manifest-response.js";
export {
  deleteSignalCatalogRequestSchema,
  type DeleteSignalCatalogRequest,
} from "./models/delete-signal-catalog-request.js";
export {
  deleteSignalCatalogResponseSchema,
  type DeleteSignalCatalogResponse,
} from "./models/delete-signal-catalog-response.js";
export {
  deleteStateTemplateRequestSchema,
  type DeleteStateTemplateRequest,
} from "./models/delete-state-template-request.js";
export {
  deleteStateTemplateResponseSchema,
  type DeleteStateTemplateResponse,
} from "./models/delete-state-template-response.js";
export { deleteVehicleRequestSchema, type DeleteVehicleRequest } from "./models/delete-vehicle-request.js";
export { deleteVehicleResponseSchema, type DeleteVehicleResponse } from "./models/delete-vehicle-response.js";
export { DiagnosticsMode, diagnosticsModeSchema } from "./models/diagnostics-mode.js";
export {
  DiagnosticsModeGetCampaignResponse,
  diagnosticsModeGetCampaignResponseSchema,
} from "./models/diagnostics-mode-get-campaign-response.js";
export {
  disassociateVehicleFleetRequestSchema,
  type DisassociateVehicleFleetRequest,
} from "./models/disassociate-vehicle-fleet-request.js";
export { EncryptionStatus, encryptionStatusSchema } from "./models/encryption-status.js";
export { EncryptionType, encryptionTypeSchema } from "./models/encryption-type.js";
export {
  EncryptionTypePutEncryptionConfigurationRequest,
  encryptionTypePutEncryptionConfigurationRequestSchema,
} from "./models/encryption-type-put-encryption-configuration-request.js";
export {
  EncryptionTypePutEncryptionConfigurationResponse,
  encryptionTypePutEncryptionConfigurationResponseSchema,
} from "./models/encryption-type-put-encryption-configuration-response.js";
export { fleetSummarySchema, type FleetSummary } from "./models/fleet-summary.js";
export { formattedVssSchema, type FormattedVss } from "./models/formatted-vss.js";
export { getCampaignRequestSchema, type GetCampaignRequest } from "./models/get-campaign-request.js";
export { getCampaignResponseSchema, type GetCampaignResponse } from "./models/get-campaign-response.js";
export {
  getDecoderManifestRequestSchema,
  type GetDecoderManifestRequest,
} from "./models/get-decoder-manifest-request.js";
export {
  getDecoderManifestResponseSchema,
  type GetDecoderManifestResponse,
} from "./models/get-decoder-manifest-response.js";
export {
  getEncryptionConfigurationResponseSchema,
  type GetEncryptionConfigurationResponse,
} from "./models/get-encryption-configuration-response.js";
export { getFleetRequestSchema, type GetFleetRequest } from "./models/get-fleet-request.js";
export { getFleetResponseSchema, type GetFleetResponse } from "./models/get-fleet-response.js";
export {
  getLoggingOptionsResponseSchema,
  type GetLoggingOptionsResponse,
} from "./models/get-logging-options-response.js";
export {
  getModelManifestRequestSchema,
  type GetModelManifestRequest,
} from "./models/get-model-manifest-request.js";
export {
  getModelManifestResponseSchema,
  type GetModelManifestResponse,
} from "./models/get-model-manifest-response.js";
export {
  getRegisterAccountStatusResponseSchema,
  type GetRegisterAccountStatusResponse,
} from "./models/get-register-account-status-response.js";
export {
  getSignalCatalogRequestSchema,
  type GetSignalCatalogRequest,
} from "./models/get-signal-catalog-request.js";
export {
  getSignalCatalogResponseSchema,
  type GetSignalCatalogResponse,
} from "./models/get-signal-catalog-response.js";
export {
  getStateTemplateRequestSchema,
  type GetStateTemplateRequest,
} from "./models/get-state-template-request.js";
export {
  getStateTemplateResponseSchema,
  type GetStateTemplateResponse,
} from "./models/get-state-template-response.js";
export { getVehicleRequestSchema, type GetVehicleRequest } from "./models/get-vehicle-request.js";
export { getVehicleResponseSchema, type GetVehicleResponse } from "./models/get-vehicle-response.js";
export {
  getVehicleStatusRequestSchema,
  type GetVehicleStatusRequest,
} from "./models/get-vehicle-status-request.js";
export {
  getVehicleStatusResponseSchema,
  type GetVehicleStatusResponse,
} from "./models/get-vehicle-status-response.js";
export {
  iamRegistrationResponseSchema,
  type IamRegistrationResponse,
} from "./models/iam-registration-response.js";
export { iamResourcesSchema, type IamResources } from "./models/iam-resources.js";
export {
  importDecoderManifestRequestSchema,
  type ImportDecoderManifestRequest,
} from "./models/import-decoder-manifest-request.js";
export {
  importDecoderManifestResponseSchema,
  type ImportDecoderManifestResponse,
} from "./models/import-decoder-manifest-response.js";
export {
  importSignalCatalogRequestSchema,
  type ImportSignalCatalogRequest,
} from "./models/import-signal-catalog-request.js";
export {
  importSignalCatalogResponseSchema,
  type ImportSignalCatalogResponse,
} from "./models/import-signal-catalog-response.js";
export {
  internalServerExceptionSchema,
  type InternalServerException,
} from "./models/internal-server-exception.js";
export {
  internalServerExceptionErrorSchema,
  type InternalServerExceptionError,
} from "./models/internal-server-exception-error.js";
export {
  invalidNetworkInterfaceSchema,
  type InvalidNetworkInterface,
} from "./models/invalid-network-interface.js";
export { invalidNodeExceptionSchema, type InvalidNodeException } from "./models/invalid-node-exception.js";
export {
  invalidNodeExceptionErrorSchema,
  type InvalidNodeExceptionError,
} from "./models/invalid-node-exception-error.js";
export { invalidSignalSchema, type InvalidSignal } from "./models/invalid-signal.js";
export { invalidSignalDecoderSchema, type InvalidSignalDecoder } from "./models/invalid-signal-decoder.js";
export {
  invalidSignalsExceptionSchema,
  type InvalidSignalsException,
} from "./models/invalid-signals-exception.js";
export {
  invalidSignalsExceptionErrorSchema,
  type InvalidSignalsExceptionError,
} from "./models/invalid-signals-exception-error.js";
export {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "./models/limit-exceeded-exception.js";
export {
  limitExceededExceptionErrorSchema,
  type LimitExceededExceptionError,
} from "./models/limit-exceeded-exception-error.js";
export { listCampaignsRequestSchema, type ListCampaignsRequest } from "./models/list-campaigns-request.js";
export { listCampaignsResponseSchema, type ListCampaignsResponse } from "./models/list-campaigns-response.js";
export {
  listDecoderManifestNetworkInterfacesRequestSchema,
  type ListDecoderManifestNetworkInterfacesRequest,
} from "./models/list-decoder-manifest-network-interfaces-request.js";
export {
  listDecoderManifestNetworkInterfacesResponseSchema,
  type ListDecoderManifestNetworkInterfacesResponse,
} from "./models/list-decoder-manifest-network-interfaces-response.js";
export {
  listDecoderManifestSignalsRequestSchema,
  type ListDecoderManifestSignalsRequest,
} from "./models/list-decoder-manifest-signals-request.js";
export {
  listDecoderManifestSignalsResponseSchema,
  type ListDecoderManifestSignalsResponse,
} from "./models/list-decoder-manifest-signals-response.js";
export {
  listDecoderManifestsRequestSchema,
  type ListDecoderManifestsRequest,
} from "./models/list-decoder-manifests-request.js";
export {
  listDecoderManifestsResponseSchema,
  type ListDecoderManifestsResponse,
} from "./models/list-decoder-manifests-response.js";
export {
  listFleetsForVehicleRequestSchema,
  type ListFleetsForVehicleRequest,
} from "./models/list-fleets-for-vehicle-request.js";
export {
  listFleetsForVehicleResponseSchema,
  type ListFleetsForVehicleResponse,
} from "./models/list-fleets-for-vehicle-response.js";
export { listFleetsRequestSchema, type ListFleetsRequest } from "./models/list-fleets-request.js";
export { listFleetsResponseSchema, type ListFleetsResponse } from "./models/list-fleets-response.js";
export {
  listModelManifestNodesRequestSchema,
  type ListModelManifestNodesRequest,
} from "./models/list-model-manifest-nodes-request.js";
export {
  listModelManifestNodesResponseSchema,
  type ListModelManifestNodesResponse,
} from "./models/list-model-manifest-nodes-response.js";
export {
  listModelManifestsRequestSchema,
  type ListModelManifestsRequest,
} from "./models/list-model-manifests-request.js";
export {
  listModelManifestsResponseSchema,
  type ListModelManifestsResponse,
} from "./models/list-model-manifests-response.js";
export { ListResponseScope, listResponseScopeSchema } from "./models/list-response-scope.js";
export {
  ListResponseScopeAwsIoTFleetWiseStateTemplateApi,
  listResponseScopeAwsIoTFleetWiseStateTemplateApiSchema,
} from "./models/list-response-scope-aws-io-tfleet-wise-state-template-api.js";
export {
  ListResponseScopeListDecoderManifestsRequest,
  listResponseScopeListDecoderManifestsRequestSchema,
} from "./models/list-response-scope-list-decoder-manifests-request.js";
export {
  ListResponseScopeListFleetsRequest,
  listResponseScopeListFleetsRequestSchema,
} from "./models/list-response-scope-list-fleets-request.js";
export {
  ListResponseScopeListModelManifestsRequest,
  listResponseScopeListModelManifestsRequestSchema,
} from "./models/list-response-scope-list-model-manifests-request.js";
export {
  ListResponseScopeListVehiclesRequest,
  listResponseScopeListVehiclesRequestSchema,
} from "./models/list-response-scope-list-vehicles-request.js";
export {
  listSignalCatalogNodesRequestSchema,
  type ListSignalCatalogNodesRequest,
} from "./models/list-signal-catalog-nodes-request.js";
export {
  listSignalCatalogNodesResponseSchema,
  type ListSignalCatalogNodesResponse,
} from "./models/list-signal-catalog-nodes-response.js";
export {
  listSignalCatalogsRequestSchema,
  type ListSignalCatalogsRequest,
} from "./models/list-signal-catalogs-request.js";
export {
  listSignalCatalogsResponseSchema,
  type ListSignalCatalogsResponse,
} from "./models/list-signal-catalogs-response.js";
export {
  listStateTemplatesRequestSchema,
  type ListStateTemplatesRequest,
} from "./models/list-state-templates-request.js";
export {
  listStateTemplatesResponseSchema,
  type ListStateTemplatesResponse,
} from "./models/list-state-templates-response.js";
export {
  listTagsForResourceRequestSchema,
  type ListTagsForResourceRequest,
} from "./models/list-tags-for-resource-request.js";
export {
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "./models/list-tags-for-resource-response.js";
export { ListType, listTypeSchema } from "./models/list-type.js";
export {
  listVehiclesInFleetRequestSchema,
  type ListVehiclesInFleetRequest,
} from "./models/list-vehicles-in-fleet-request.js";
export {
  listVehiclesInFleetResponseSchema,
  type ListVehiclesInFleetResponse,
} from "./models/list-vehicles-in-fleet-response.js";
export { listVehiclesRequestSchema, type ListVehiclesRequest } from "./models/list-vehicles-request.js";
export { listVehiclesResponseSchema, type ListVehiclesResponse } from "./models/list-vehicles-response.js";
export { LogType, logTypeSchema } from "./models/log-type.js";
export { messageSignalSchema, type MessageSignal } from "./models/message-signal.js";
export { modelManifestSummarySchema, type ModelManifestSummary } from "./models/model-manifest-summary.js";
export { mqttTopicConfigSchema, type MqttTopicConfig } from "./models/mqtt-topic-config.js";
export { networkFileDefinitionSchema, type NetworkFileDefinition } from "./models/network-file-definition.js";
export { networkInterfaceSchema, type NetworkInterface } from "./models/network-interface.js";
export { nodeSchema, type Node } from "./models/node.js";
export { nodeCountsSchema, type NodeCounts } from "./models/node-counts.js";
export { obdInterfaceSchema, type ObdInterface } from "./models/obd-interface.js";
export { obdSignalSchema, type ObdSignal } from "./models/obd-signal.js";
export {
  periodicStateTemplateUpdateStrategySchema,
  type PeriodicStateTemplateUpdateStrategy,
} from "./models/periodic-state-template-update-strategy.js";
export {
  primitiveMessageDefinitionSchema,
  type PrimitiveMessageDefinition,
} from "./models/primitive-message-definition.js";
export { PrimitiveType, primitiveTypeSchema } from "./models/primitive-type.js";
export {
  putEncryptionConfigurationRequestSchema,
  type PutEncryptionConfigurationRequest,
} from "./models/put-encryption-configuration-request.js";
export {
  putEncryptionConfigurationResponseSchema,
  type PutEncryptionConfigurationResponse,
} from "./models/put-encryption-configuration-response.js";
export {
  putLoggingOptionsRequestSchema,
  type PutLoggingOptionsRequest,
} from "./models/put-logging-options-request.js";
export {
  ros2PrimitiveMessageDefinitionSchema,
  type Ros2PrimitiveMessageDefinition,
} from "./models/ros2-primitive-message-definition.js";
export { Reason, reasonSchema } from "./models/reason.js";
export {
  ReasonInvalidNetworkInterface,
  reasonInvalidNetworkInterfaceSchema,
} from "./models/reason-invalid-network-interface.js";
export { ReasonUnknownOperation, reasonUnknownOperationSchema } from "./models/reason-unknown-operation.js";
export {
  registerAccountRequestSchema,
  type RegisterAccountRequest,
} from "./models/register-account-request.js";
export {
  registerAccountResponseSchema,
  type RegisterAccountResponse,
} from "./models/register-account-response.js";
export { RegisterAccountStatus, registerAccountStatusSchema } from "./models/register-account-status.js";
export { RegistrationStatus, registrationStatusSchema } from "./models/registration-status.js";
export {
  RegistrationStatusIamRegistrationResponse,
  registrationStatusIamRegistrationResponseSchema,
} from "./models/registration-status-iam-registration-response.js";
export {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "./models/resource-not-found-exception.js";
export {
  resourceNotFoundExceptionErrorSchema,
  type ResourceNotFoundExceptionError,
} from "./models/resource-not-found-exception-error.js";
export { s3ConfigSchema, type S3Config } from "./models/s3-config.js";
export { sensorSchema, type Sensor } from "./models/sensor.js";
export { signalCatalogSummarySchema, type SignalCatalogSummary } from "./models/signal-catalog-summary.js";
export { signalDecoderSchema, type SignalDecoder } from "./models/signal-decoder.js";
export { signalFetchConfigSchema, type SignalFetchConfig } from "./models/signal-fetch-config.js";
export {
  signalFetchInformationSchema,
  type SignalFetchInformation,
} from "./models/signal-fetch-information.js";
export { signalInformationSchema, type SignalInformation } from "./models/signal-information.js";
export { SignalNodeType, signalNodeTypeSchema } from "./models/signal-node-type.js";
export { SignalValueType, signalValueTypeSchema } from "./models/signal-value-type.js";
export { SpoolingMode, spoolingModeSchema } from "./models/spooling-mode.js";
export {
  SpoolingModeGetCampaignResponse,
  spoolingModeGetCampaignResponseSchema,
} from "./models/spooling-mode-get-campaign-response.js";
export {
  stateTemplateAssociationSchema,
  type StateTemplateAssociation,
} from "./models/state-template-association.js";
export { stateTemplateSummarySchema, type StateTemplateSummary } from "./models/state-template-summary.js";
export {
  stateTemplateUpdateStrategySchema,
  type StateTemplateUpdateStrategy,
} from "./models/state-template-update-strategy.js";
export { Status, statusSchema } from "./models/status.js";
export { StatusActive, statusActiveSchema } from "./models/status-active.js";
export { StatusDraft, statusDraftSchema } from "./models/status-draft.js";
export {
  StatusGetCampaignResponse,
  statusGetCampaignResponseSchema,
} from "./models/status-get-campaign-response.js";
export {
  StatusGetModelManifestResponse,
  statusGetModelManifestResponseSchema,
} from "./models/status-get-model-manifest-response.js";
export {
  StatusUpdateCampaignResponse,
  statusUpdateCampaignResponseSchema,
} from "./models/status-update-campaign-response.js";
export {
  StatusUpdateDecoderManifestRequest,
  statusUpdateDecoderManifestRequestSchema,
} from "./models/status-update-decoder-manifest-request.js";
export { StatusVehicleStatus, statusVehicleStatusSchema } from "./models/status-vehicle-status.js";
export {
  StorageCompressionFormat,
  storageCompressionFormatSchema,
} from "./models/storage-compression-format.js";
export { storageMaximumSizeSchema, type StorageMaximumSize } from "./models/storage-maximum-size.js";
export {
  storageMinimumTimeToLiveSchema,
  type StorageMinimumTimeToLive,
} from "./models/storage-minimum-time-to-live.js";
export { structuredMessageSchema, type StructuredMessage } from "./models/structured-message.js";
export {
  structuredMessageFieldNameAndDataTypePairSchema,
  type StructuredMessageFieldNameAndDataTypePair,
} from "./models/structured-message-field-name-and-data-type-pair.js";
export {
  structuredMessageListDefinitionSchema,
  type StructuredMessageListDefinition,
} from "./models/structured-message-list-definition.js";
export { tagSchema, type Tag } from "./models/tag.js";
export { tagResourceRequestSchema, type TagResourceRequest } from "./models/tag-resource-request.js";
export { throttlingExceptionSchema, type ThrottlingException } from "./models/throttling-exception.js";
export {
  throttlingExceptionErrorSchema,
  type ThrottlingExceptionError,
} from "./models/throttling-exception-error.js";
export {
  timeBasedCollectionSchemeSchema,
  type TimeBasedCollectionScheme,
} from "./models/time-based-collection-scheme.js";
export {
  timeBasedSignalFetchConfigSchema,
  type TimeBasedSignalFetchConfig,
} from "./models/time-based-signal-fetch-config.js";
export { timePeriodSchema, type TimePeriod } from "./models/time-period.js";
export { timestreamConfigSchema, type TimestreamConfig } from "./models/timestream-config.js";
export {
  timestreamRegistrationResponseSchema,
  type TimestreamRegistrationResponse,
} from "./models/timestream-registration-response.js";
export { timestreamResourcesSchema, type TimestreamResources } from "./models/timestream-resources.js";
export { TriggerMode, triggerModeSchema } from "./models/trigger-mode.js";
export {
  TriggerModeConditionBasedSignalFetchConfig,
  triggerModeConditionBasedSignalFetchConfigSchema,
} from "./models/trigger-mode-condition-based-signal-fetch-config.js";
export { Type, typeSchema } from "./models/type.js";
export { TypeNetworkInterface, typeNetworkInterfaceSchema } from "./models/type-network-interface.js";
export { Unit, unitSchema } from "./models/unit.js";
export { UnitStorageMaximumSize, unitStorageMaximumSizeSchema } from "./models/unit-storage-maximum-size.js";
export {
  UnitStorageMinimumTimeToLive,
  unitStorageMinimumTimeToLiveSchema,
} from "./models/unit-storage-minimum-time-to-live.js";
export { untagResourceRequestSchema, type UntagResourceRequest } from "./models/untag-resource-request.js";
export { updateCampaignRequestSchema, type UpdateCampaignRequest } from "./models/update-campaign-request.js";
export {
  updateCampaignResponseSchema,
  type UpdateCampaignResponse,
} from "./models/update-campaign-response.js";
export {
  updateDecoderManifestRequestSchema,
  type UpdateDecoderManifestRequest,
} from "./models/update-decoder-manifest-request.js";
export {
  updateDecoderManifestResponseSchema,
  type UpdateDecoderManifestResponse,
} from "./models/update-decoder-manifest-response.js";
export { updateFleetRequestSchema, type UpdateFleetRequest } from "./models/update-fleet-request.js";
export { updateFleetResponseSchema, type UpdateFleetResponse } from "./models/update-fleet-response.js";
export {
  updateModelManifestRequestSchema,
  type UpdateModelManifestRequest,
} from "./models/update-model-manifest-request.js";
export {
  updateModelManifestResponseSchema,
  type UpdateModelManifestResponse,
} from "./models/update-model-manifest-response.js";
export {
  updateSignalCatalogRequestSchema,
  type UpdateSignalCatalogRequest,
} from "./models/update-signal-catalog-request.js";
export {
  updateSignalCatalogResponseSchema,
  type UpdateSignalCatalogResponse,
} from "./models/update-signal-catalog-response.js";
export {
  updateStateTemplateRequestSchema,
  type UpdateStateTemplateRequest,
} from "./models/update-state-template-request.js";
export {
  updateStateTemplateResponseSchema,
  type UpdateStateTemplateResponse,
} from "./models/update-state-template-response.js";
export { updateVehicleErrorSchema, type UpdateVehicleError } from "./models/update-vehicle-error.js";
export { updateVehicleRequestSchema, type UpdateVehicleRequest } from "./models/update-vehicle-request.js";
export {
  updateVehicleRequestItemSchema,
  type UpdateVehicleRequestItem,
} from "./models/update-vehicle-request-item.js";
export { updateVehicleResponseSchema, type UpdateVehicleResponse } from "./models/update-vehicle-response.js";
export {
  updateVehicleResponseItemSchema,
  type UpdateVehicleResponseItem,
} from "./models/update-vehicle-response-item.js";
export { validationExceptionSchema, type ValidationException } from "./models/validation-exception.js";
export {
  validationExceptionFieldSchema,
  type ValidationExceptionField,
} from "./models/validation-exception-field.js";
export {
  validationExceptionErrorSchema,
  type ValidationExceptionError,
} from "./models/validation-exception-error.js";
export { vehicleMiddlewareSchema, type VehicleMiddleware } from "./models/vehicle-middleware.js";
export { vehicleStatusSchema, type VehicleStatus } from "./models/vehicle-status.js";
export { vehicleSummarySchema, type VehicleSummary } from "./models/vehicle-summary.js";
export { XAmzTarget, xAmzTargetSchema } from "./models/xamz-target.js";
export {
  XAmzTargetAwsIoTFleetWiseOperationsApi,
  xAmzTargetAwsIoTFleetWiseOperationsApiSchema,
} from "./models/xamz-target-aws-io-tfleet-wise-operations-api.js";
export {
  XAmzTargetAwsIoTFleetWiseStateTemplateApi,
  xAmzTargetAwsIoTFleetWiseStateTemplateApiSchema,
} from "./models/xamz-target-aws-io-tfleet-wise-state-template-api.js";
export {
  XAmzTargetAssociateVehicleFleet,
  xAmzTargetAssociateVehicleFleetSchema,
} from "./models/xamz-target-associate-vehicle-fleet.js";
export {
  XAmzTargetBatchUpdateVehicle,
  xAmzTargetBatchUpdateVehicleSchema,
} from "./models/xamz-target-batch-update-vehicle.js";
export {
  XAmzTargetCreateCampaign,
  xAmzTargetCreateCampaignSchema,
} from "./models/xamz-target-create-campaign.js";
export {
  XAmzTargetCreateDecoderManifest,
  xAmzTargetCreateDecoderManifestSchema,
} from "./models/xamz-target-create-decoder-manifest.js";
export { XAmzTargetCreateFleet, xAmzTargetCreateFleetSchema } from "./models/xamz-target-create-fleet.js";
export {
  XAmzTargetCreateModelManifest,
  xAmzTargetCreateModelManifestSchema,
} from "./models/xamz-target-create-model-manifest.js";
export {
  XAmzTargetCreateSignalCatalog,
  xAmzTargetCreateSignalCatalogSchema,
} from "./models/xamz-target-create-signal-catalog.js";
export {
  XAmzTargetCreateVehicle,
  xAmzTargetCreateVehicleSchema,
} from "./models/xamz-target-create-vehicle.js";
export {
  XAmzTargetDeleteCampaign,
  xAmzTargetDeleteCampaignSchema,
} from "./models/xamz-target-delete-campaign.js";
export {
  XAmzTargetDeleteDecoderManifest,
  xAmzTargetDeleteDecoderManifestSchema,
} from "./models/xamz-target-delete-decoder-manifest.js";
export { XAmzTargetDeleteFleet, xAmzTargetDeleteFleetSchema } from "./models/xamz-target-delete-fleet.js";
export {
  XAmzTargetDeleteModelManifest,
  xAmzTargetDeleteModelManifestSchema,
} from "./models/xamz-target-delete-model-manifest.js";
export {
  XAmzTargetDeleteSignalCatalog,
  xAmzTargetDeleteSignalCatalogSchema,
} from "./models/xamz-target-delete-signal-catalog.js";
export {
  XAmzTargetDeleteStateTemplate,
  xAmzTargetDeleteStateTemplateSchema,
} from "./models/xamz-target-delete-state-template.js";
export {
  XAmzTargetDeleteVehicle,
  xAmzTargetDeleteVehicleSchema,
} from "./models/xamz-target-delete-vehicle.js";
export {
  XAmzTargetDisassociateVehicleFleet,
  xAmzTargetDisassociateVehicleFleetSchema,
} from "./models/xamz-target-disassociate-vehicle-fleet.js";
export { XAmzTargetGetCampaign, xAmzTargetGetCampaignSchema } from "./models/xamz-target-get-campaign.js";
export {
  XAmzTargetGetDecoderManifest,
  xAmzTargetGetDecoderManifestSchema,
} from "./models/xamz-target-get-decoder-manifest.js";
export { XAmzTargetGetFleet, xAmzTargetGetFleetSchema } from "./models/xamz-target-get-fleet.js";
export {
  XAmzTargetGetLoggingOptions,
  xAmzTargetGetLoggingOptionsSchema,
} from "./models/xamz-target-get-logging-options.js";
export {
  XAmzTargetGetModelManifest,
  xAmzTargetGetModelManifestSchema,
} from "./models/xamz-target-get-model-manifest.js";
export {
  XAmzTargetGetRegisterAccountStatus,
  xAmzTargetGetRegisterAccountStatusSchema,
} from "./models/xamz-target-get-register-account-status.js";
export {
  XAmzTargetGetSignalCatalog,
  xAmzTargetGetSignalCatalogSchema,
} from "./models/xamz-target-get-signal-catalog.js";
export {
  XAmzTargetGetStateTemplate,
  xAmzTargetGetStateTemplateSchema,
} from "./models/xamz-target-get-state-template.js";
export { XAmzTargetGetVehicle, xAmzTargetGetVehicleSchema } from "./models/xamz-target-get-vehicle.js";
export {
  XAmzTargetGetVehicleStatus,
  xAmzTargetGetVehicleStatusSchema,
} from "./models/xamz-target-get-vehicle-status.js";
export {
  XAmzTargetImportDecoderManifest,
  xAmzTargetImportDecoderManifestSchema,
} from "./models/xamz-target-import-decoder-manifest.js";
export {
  XAmzTargetImportSignalCatalog,
  xAmzTargetImportSignalCatalogSchema,
} from "./models/xamz-target-import-signal-catalog.js";
export {
  XAmzTargetListCampaigns,
  xAmzTargetListCampaignsSchema,
} from "./models/xamz-target-list-campaigns.js";
export {
  XAmzTargetListDecoderManifestNetworkInterfaces,
  xAmzTargetListDecoderManifestNetworkInterfacesSchema,
} from "./models/xamz-target-list-decoder-manifest-network-interfaces.js";
export {
  XAmzTargetListDecoderManifestSignals,
  xAmzTargetListDecoderManifestSignalsSchema,
} from "./models/xamz-target-list-decoder-manifest-signals.js";
export {
  XAmzTargetListDecoderManifests,
  xAmzTargetListDecoderManifestsSchema,
} from "./models/xamz-target-list-decoder-manifests.js";
export { XAmzTargetListFleets, xAmzTargetListFleetsSchema } from "./models/xamz-target-list-fleets.js";
export {
  XAmzTargetListFleetsForVehicle,
  xAmzTargetListFleetsForVehicleSchema,
} from "./models/xamz-target-list-fleets-for-vehicle.js";
export {
  XAmzTargetListModelManifestNodes,
  xAmzTargetListModelManifestNodesSchema,
} from "./models/xamz-target-list-model-manifest-nodes.js";
export {
  XAmzTargetListModelManifests,
  xAmzTargetListModelManifestsSchema,
} from "./models/xamz-target-list-model-manifests.js";
export {
  XAmzTargetListSignalCatalogNodes,
  xAmzTargetListSignalCatalogNodesSchema,
} from "./models/xamz-target-list-signal-catalog-nodes.js";
export {
  XAmzTargetListSignalCatalogs,
  xAmzTargetListSignalCatalogsSchema,
} from "./models/xamz-target-list-signal-catalogs.js";
export {
  XAmzTargetListStateTemplates,
  xAmzTargetListStateTemplatesSchema,
} from "./models/xamz-target-list-state-templates.js";
export {
  XAmzTargetListTagsForResource,
  xAmzTargetListTagsForResourceSchema,
} from "./models/xamz-target-list-tags-for-resource.js";
export { XAmzTargetListVehicles, xAmzTargetListVehiclesSchema } from "./models/xamz-target-list-vehicles.js";
export {
  XAmzTargetListVehiclesInFleet,
  xAmzTargetListVehiclesInFleetSchema,
} from "./models/xamz-target-list-vehicles-in-fleet.js";
export {
  XAmzTargetPutEncryptionConfiguration,
  xAmzTargetPutEncryptionConfigurationSchema,
} from "./models/xamz-target-put-encryption-configuration.js";
export {
  XAmzTargetPutLoggingOptions,
  xAmzTargetPutLoggingOptionsSchema,
} from "./models/xamz-target-put-logging-options.js";
export {
  XAmzTargetRegisterAccount,
  xAmzTargetRegisterAccountSchema,
} from "./models/xamz-target-register-account.js";
export { XAmzTargetTagResource, xAmzTargetTagResourceSchema } from "./models/xamz-target-tag-resource.js";
export {
  XAmzTargetUntagResource,
  xAmzTargetUntagResourceSchema,
} from "./models/xamz-target-untag-resource.js";
export {
  XAmzTargetUpdateCampaign,
  xAmzTargetUpdateCampaignSchema,
} from "./models/xamz-target-update-campaign.js";
export {
  XAmzTargetUpdateDecoderManifest,
  xAmzTargetUpdateDecoderManifestSchema,
} from "./models/xamz-target-update-decoder-manifest.js";
export { XAmzTargetUpdateFleet, xAmzTargetUpdateFleetSchema } from "./models/xamz-target-update-fleet.js";
export {
  XAmzTargetUpdateModelManifest,
  xAmzTargetUpdateModelManifestSchema,
} from "./models/xamz-target-update-model-manifest.js";
export {
  XAmzTargetUpdateSignalCatalog,
  xAmzTargetUpdateSignalCatalogSchema,
} from "./models/xamz-target-update-signal-catalog.js";
export {
  XAmzTargetUpdateStateTemplate,
  xAmzTargetUpdateStateTemplateSchema,
} from "./models/xamz-target-update-state-template.js";
export {
  XAmzTargetUpdateVehicle,
  xAmzTargetUpdateVehicleSchema,
} from "./models/xamz-target-update-vehicle.js";

export {
  CoreError as AmazonIotFleetwiseError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
