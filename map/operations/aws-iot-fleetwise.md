<!-- Generated file — do not edit; regenerated with the SDK. -->

# AwsIotFleetwise — operations

Accessor: `client.awsIotFleetwise` · Source: `src/resources/aws-iot-fleetwise.ts` · 50 operations · Request and error types: namespace `AwsIotFleetwise`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-fleetwise`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateVehicleFleet

- **Signature**: `associateVehicleFleet(request: AwsIotFleetwise.AssociateVehicleFleetRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.AssociateVehicleFleetError>`
- **Wire**: `POST /#AssociateVehicleFleet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.AssociateVehicleFleetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.AssociateVehicleFleetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAssociateVehicleFleet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAssociateVehicleFleet` | `xAmzTargetAssociateVehicleFleetSchema` | `src/models/xamz-target-associate-vehicle-fleet.ts` |

### batchCreateVehicle

- **Signature**: `batchCreateVehicle(request: AwsIotFleetwise.BatchCreateVehicleRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.BatchCreateVehicleError>`
- **Wire**: `POST /#BatchCreateVehicle`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.BatchCreateVehicleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.BatchCreateVehicleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### batchUpdateVehicle

- **Signature**: `batchUpdateVehicle(request: AwsIotFleetwise.BatchUpdateVehicleRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.BatchUpdateVehicleError>`
- **Wire**: `POST /#BatchUpdateVehicle`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.BatchUpdateVehicleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.BatchUpdateVehicleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetBatchUpdateVehicle` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetBatchUpdateVehicle` | `xAmzTargetBatchUpdateVehicleSchema` | `src/models/xamz-target-batch-update-vehicle.ts` |

### createCampaign

- **Signature**: `createCampaign(request: AwsIotFleetwise.CreateCampaignRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.CreateCampaignError>`
- **Wire**: `POST /#CreateCampaign`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.CreateCampaignError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.CreateCampaignRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateCampaign` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateCampaign` | `xAmzTargetCreateCampaignSchema` | `src/models/xamz-target-create-campaign.ts` |

### createDecoderManifest

- **Signature**: `createDecoderManifest(request: AwsIotFleetwise.CreateDecoderManifestRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.CreateDecoderManifestError>`
- **Wire**: `POST /#CreateDecoderManifest`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.CreateDecoderManifestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.CreateDecoderManifestRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateDecoderManifest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateDecoderManifest` | `xAmzTargetCreateDecoderManifestSchema` | `src/models/xamz-target-create-decoder-manifest.ts` |

### createFleet

- **Signature**: `createFleet(request: AwsIotFleetwise.CreateFleetRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.CreateFleetError>`
- **Wire**: `POST /#CreateFleet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.CreateFleetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.CreateFleetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateFleet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateFleet` | `xAmzTargetCreateFleetSchema` | `src/models/xamz-target-create-fleet.ts` |

### createModelManifest

- **Signature**: `createModelManifest(request: AwsIotFleetwise.CreateModelManifestRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.CreateModelManifestError>`
- **Wire**: `POST /#CreateModelManifest`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.CreateModelManifestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.CreateModelManifestRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateModelManifest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateModelManifest` | `xAmzTargetCreateModelManifestSchema` | `src/models/xamz-target-create-model-manifest.ts` |

### createSignalCatalog

- **Signature**: `createSignalCatalog(request: AwsIotFleetwise.CreateSignalCatalogRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.CreateSignalCatalogError>`
- **Wire**: `POST /#CreateSignalCatalog`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.CreateSignalCatalogError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.CreateSignalCatalogRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateSignalCatalog` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateSignalCatalog` | `xAmzTargetCreateSignalCatalogSchema` | `src/models/xamz-target-create-signal-catalog.ts` |

### createVehicle

- **Signature**: `createVehicle(request: AwsIotFleetwise.CreateVehicleRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.CreateVehicleApiError>`
- **Wire**: `POST /#CreateVehicle`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.CreateVehicleApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.CreateVehicleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateVehicle` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateVehicle` | `xAmzTargetCreateVehicleSchema` | `src/models/xamz-target-create-vehicle.ts` |

### deleteCampaign

- **Signature**: `deleteCampaign(request: AwsIotFleetwise.DeleteCampaignRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.DeleteCampaignError>`
- **Wire**: `POST /#DeleteCampaign`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.DeleteCampaignError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.DeleteCampaignRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteCampaign` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteCampaign` | `xAmzTargetDeleteCampaignSchema` | `src/models/xamz-target-delete-campaign.ts` |

### deleteDecoderManifest

- **Signature**: `deleteDecoderManifest(request: AwsIotFleetwise.DeleteDecoderManifestRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.DeleteDecoderManifestError>`
- **Wire**: `POST /#DeleteDecoderManifest`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.DeleteDecoderManifestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.DeleteDecoderManifestRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteDecoderManifest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteDecoderManifest` | `xAmzTargetDeleteDecoderManifestSchema` | `src/models/xamz-target-delete-decoder-manifest.ts` |

### deleteFleet

- **Signature**: `deleteFleet(request: AwsIotFleetwise.DeleteFleetRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.DeleteFleetError>`
- **Wire**: `POST /#DeleteFleet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.DeleteFleetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.DeleteFleetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteFleet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteFleet` | `xAmzTargetDeleteFleetSchema` | `src/models/xamz-target-delete-fleet.ts` |

### deleteModelManifest

- **Signature**: `deleteModelManifest(request: AwsIotFleetwise.DeleteModelManifestRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.DeleteModelManifestError>`
- **Wire**: `POST /#DeleteModelManifest`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.DeleteModelManifestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.DeleteModelManifestRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteModelManifest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteModelManifest` | `xAmzTargetDeleteModelManifestSchema` | `src/models/xamz-target-delete-model-manifest.ts` |

### deleteSignalCatalog

- **Signature**: `deleteSignalCatalog(request: AwsIotFleetwise.DeleteSignalCatalogRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.DeleteSignalCatalogError>`
- **Wire**: `POST /#DeleteSignalCatalog`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.DeleteSignalCatalogError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.DeleteSignalCatalogRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteSignalCatalog` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteSignalCatalog` | `xAmzTargetDeleteSignalCatalogSchema` | `src/models/xamz-target-delete-signal-catalog.ts` |

### deleteVehicle

- **Signature**: `deleteVehicle(request: AwsIotFleetwise.DeleteVehicleRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.DeleteVehicleError>`
- **Wire**: `POST /#DeleteVehicle`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.DeleteVehicleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.DeleteVehicleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteVehicle` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteVehicle` | `xAmzTargetDeleteVehicleSchema` | `src/models/xamz-target-delete-vehicle.ts` |

### disassociateVehicleFleet

- **Signature**: `disassociateVehicleFleet(request: AwsIotFleetwise.DisassociateVehicleFleetRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.DisassociateVehicleFleetError>`
- **Wire**: `POST /#DisassociateVehicleFleet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.DisassociateVehicleFleetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.DisassociateVehicleFleetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisassociateVehicleFleet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisassociateVehicleFleet` | `xAmzTargetDisassociateVehicleFleetSchema` | `src/models/xamz-target-disassociate-vehicle-fleet.ts` |

### getCampaign

- **Signature**: `getCampaign(request: AwsIotFleetwise.GetCampaignRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.GetCampaignError>`
- **Wire**: `POST /#GetCampaign`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.GetCampaignError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.GetCampaignRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetCampaign` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetCampaign` | `xAmzTargetGetCampaignSchema` | `src/models/xamz-target-get-campaign.ts` |

### getDecoderManifest

- **Signature**: `getDecoderManifest(request: AwsIotFleetwise.GetDecoderManifestRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.GetDecoderManifestError>`
- **Wire**: `POST /#GetDecoderManifest`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.GetDecoderManifestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.GetDecoderManifestRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDecoderManifest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDecoderManifest` | `xAmzTargetGetDecoderManifestSchema` | `src/models/xamz-target-get-decoder-manifest.ts` |

### getFleet

- **Signature**: `getFleet(request: AwsIotFleetwise.GetFleetRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.GetFleetError>`
- **Wire**: `POST /#GetFleet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.GetFleetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.GetFleetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetFleet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetFleet` | `xAmzTargetGetFleetSchema` | `src/models/xamz-target-get-fleet.ts` |

### getLoggingOptions

- **Signature**: `getLoggingOptions(request: AwsIotFleetwise.GetLoggingOptionsRequest, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.GetLoggingOptionsError>`
- **Wire**: `POST /#GetLoggingOptions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.GetLoggingOptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.GetLoggingOptionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetLoggingOptions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetLoggingOptions` | `xAmzTargetGetLoggingOptionsSchema` | `src/models/xamz-target-get-logging-options.ts` |

### getModelManifest

- **Signature**: `getModelManifest(request: AwsIotFleetwise.GetModelManifestRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.GetModelManifestError>`
- **Wire**: `POST /#GetModelManifest`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.GetModelManifestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.GetModelManifestRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetModelManifest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetModelManifest` | `xAmzTargetGetModelManifestSchema` | `src/models/xamz-target-get-model-manifest.ts` |

### getRegisterAccountStatus

- **Signature**: `getRegisterAccountStatus(request: AwsIotFleetwise.GetRegisterAccountStatusRequest, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.GetRegisterAccountStatusError>`
- **Wire**: `POST /#GetRegisterAccountStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.GetRegisterAccountStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.GetRegisterAccountStatusRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRegisterAccountStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRegisterAccountStatus` | `xAmzTargetGetRegisterAccountStatusSchema` | `src/models/xamz-target-get-register-account-status.ts` |

### getSignalCatalog

- **Signature**: `getSignalCatalog(request: AwsIotFleetwise.GetSignalCatalogRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.GetSignalCatalogError>`
- **Wire**: `POST /#GetSignalCatalog`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.GetSignalCatalogError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.GetSignalCatalogRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetSignalCatalog` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetSignalCatalog` | `xAmzTargetGetSignalCatalogSchema` | `src/models/xamz-target-get-signal-catalog.ts` |

### getVehicle

- **Signature**: `getVehicle(request: AwsIotFleetwise.GetVehicleRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.GetVehicleError>`
- **Wire**: `POST /#GetVehicle`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.GetVehicleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.GetVehicleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetVehicle` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetVehicle` | `xAmzTargetGetVehicleSchema` | `src/models/xamz-target-get-vehicle.ts` |

### getVehicleStatus

- **Signature**: `getVehicleStatus(request: AwsIotFleetwise.GetVehicleStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.GetVehicleStatusError>`
- **Wire**: `POST /#GetVehicleStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.GetVehicleStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.GetVehicleStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetVehicleStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetVehicleStatus` | `xAmzTargetGetVehicleStatusSchema` | `src/models/xamz-target-get-vehicle-status.ts` |

### importDecoderManifest

- **Signature**: `importDecoderManifest(request: AwsIotFleetwise.ImportDecoderManifestRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.ImportDecoderManifestError>`
- **Wire**: `POST /#ImportDecoderManifest`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.ImportDecoderManifestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.ImportDecoderManifestRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetImportDecoderManifest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetImportDecoderManifest` | `xAmzTargetImportDecoderManifestSchema` | `src/models/xamz-target-import-decoder-manifest.ts` |

### importSignalCatalog

- **Signature**: `importSignalCatalog(request: AwsIotFleetwise.ImportSignalCatalogRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.ImportSignalCatalogError>`
- **Wire**: `POST /#ImportSignalCatalog`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.ImportSignalCatalogError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.ImportSignalCatalogRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetImportSignalCatalog` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetImportSignalCatalog` | `xAmzTargetImportSignalCatalogSchema` | `src/models/xamz-target-import-signal-catalog.ts` |

### listCampaigns

- **Signature**: `listCampaigns(request: AwsIotFleetwise.ListCampaignsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.ListCampaignsError>`
- **Wire**: `POST /#ListCampaigns`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.ListCampaignsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.ListCampaignsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListCampaigns` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListCampaigns` | `xAmzTargetListCampaignsSchema` | `src/models/xamz-target-list-campaigns.ts` |

### listDecoderManifestNetworkInterfaces

- **Signature**: `listDecoderManifestNetworkInterfaces(request: AwsIotFleetwise.ListDecoderManifestNetworkInterfacesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.ListDecoderManifestNetworkInterfacesError>`
- **Wire**: `POST /#ListDecoderManifestNetworkInterfaces`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.ListDecoderManifestNetworkInterfacesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.ListDecoderManifestNetworkInterfacesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListDecoderManifestNetworkInterfaces` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListDecoderManifestNetworkInterfaces` | `xAmzTargetListDecoderManifestNetworkInterfacesSchema` | `src/models/xamz-target-list-decoder-manifest-network-interfaces.ts` |

### listDecoderManifestSignals

- **Signature**: `listDecoderManifestSignals(request: AwsIotFleetwise.ListDecoderManifestSignalsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.ListDecoderManifestSignalsError>`
- **Wire**: `POST /#ListDecoderManifestSignals`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.ListDecoderManifestSignalsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.ListDecoderManifestSignalsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListDecoderManifestSignals` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListDecoderManifestSignals` | `xAmzTargetListDecoderManifestSignalsSchema` | `src/models/xamz-target-list-decoder-manifest-signals.ts` |

### listDecoderManifests

- **Signature**: `listDecoderManifests(request: AwsIotFleetwise.ListDecoderManifestsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.ListDecoderManifestsError>`
- **Wire**: `POST /#ListDecoderManifests`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.ListDecoderManifestsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.ListDecoderManifestsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListDecoderManifests` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListDecoderManifests` | `xAmzTargetListDecoderManifestsSchema` | `src/models/xamz-target-list-decoder-manifests.ts` |

### listFleets

- **Signature**: `listFleets(request: AwsIotFleetwise.ListFleetsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.ListFleetsError>`
- **Wire**: `POST /#ListFleets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.ListFleetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.ListFleetsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListFleets` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListFleets` | `xAmzTargetListFleetsSchema` | `src/models/xamz-target-list-fleets.ts` |

### listFleetsForVehicle

- **Signature**: `listFleetsForVehicle(request: AwsIotFleetwise.ListFleetsForVehicleRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.ListFleetsForVehicleError>`
- **Wire**: `POST /#ListFleetsForVehicle`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.ListFleetsForVehicleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.ListFleetsForVehicleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListFleetsForVehicle` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListFleetsForVehicle` | `xAmzTargetListFleetsForVehicleSchema` | `src/models/xamz-target-list-fleets-for-vehicle.ts` |

### listModelManifestNodes

- **Signature**: `listModelManifestNodes(request: AwsIotFleetwise.ListModelManifestNodesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.ListModelManifestNodesError>`
- **Wire**: `POST /#ListModelManifestNodes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.ListModelManifestNodesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.ListModelManifestNodesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListModelManifestNodes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListModelManifestNodes` | `xAmzTargetListModelManifestNodesSchema` | `src/models/xamz-target-list-model-manifest-nodes.ts` |

### listModelManifests

- **Signature**: `listModelManifests(request: AwsIotFleetwise.ListModelManifestsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.ListModelManifestsError>`
- **Wire**: `POST /#ListModelManifests`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.ListModelManifestsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.ListModelManifestsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListModelManifests` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListModelManifests` | `xAmzTargetListModelManifestsSchema` | `src/models/xamz-target-list-model-manifests.ts` |

### listSignalCatalogNodes

- **Signature**: `listSignalCatalogNodes(request: AwsIotFleetwise.ListSignalCatalogNodesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.ListSignalCatalogNodesError>`
- **Wire**: `POST /#ListSignalCatalogNodes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.ListSignalCatalogNodesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.ListSignalCatalogNodesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListSignalCatalogNodes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListSignalCatalogNodes` | `xAmzTargetListSignalCatalogNodesSchema` | `src/models/xamz-target-list-signal-catalog-nodes.ts` |

### listSignalCatalogs

- **Signature**: `listSignalCatalogs(request: AwsIotFleetwise.ListSignalCatalogsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.ListSignalCatalogsError>`
- **Wire**: `POST /#ListSignalCatalogs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.ListSignalCatalogsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.ListSignalCatalogsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListSignalCatalogs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListSignalCatalogs` | `xAmzTargetListSignalCatalogsSchema` | `src/models/xamz-target-list-signal-catalogs.ts` |

### listTagsForResource

- **Signature**: `listTagsForResource(request: AwsIotFleetwise.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.ListTagsForResourceError>`
- **Wire**: `POST /#ListTagsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.ListTagsForResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTagsForResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTagsForResource` | `xAmzTargetListTagsForResourceSchema` | `src/models/xamz-target-list-tags-for-resource.ts` |

### listVehicles

- **Signature**: `listVehicles(request: AwsIotFleetwise.ListVehiclesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.ListVehiclesError>`
- **Wire**: `POST /#ListVehicles`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.ListVehiclesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.ListVehiclesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListVehicles` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListVehicles` | `xAmzTargetListVehiclesSchema` | `src/models/xamz-target-list-vehicles.ts` |

### listVehiclesInFleet

- **Signature**: `listVehiclesInFleet(request: AwsIotFleetwise.ListVehiclesInFleetRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.ListVehiclesInFleetError>`
- **Wire**: `POST /#ListVehiclesInFleet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.ListVehiclesInFleetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.ListVehiclesInFleetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListVehiclesInFleet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListVehiclesInFleet` | `xAmzTargetListVehiclesInFleetSchema` | `src/models/xamz-target-list-vehicles-in-fleet.ts` |

### putLoggingOptions

- **Signature**: `putLoggingOptions(request: AwsIotFleetwise.PutLoggingOptionsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.PutLoggingOptionsError>`
- **Wire**: `POST /#PutLoggingOptions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.PutLoggingOptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.PutLoggingOptionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutLoggingOptions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutLoggingOptions` | `xAmzTargetPutLoggingOptionsSchema` | `src/models/xamz-target-put-logging-options.ts` |

### registerAccount

- **Signature**: `registerAccount(request: AwsIotFleetwise.RegisterAccountRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.RegisterAccountError>`
- **Wire**: `POST /#RegisterAccount`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.RegisterAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.RegisterAccountRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRegisterAccount` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRegisterAccount` | `xAmzTargetRegisterAccountSchema` | `src/models/xamz-target-register-account.ts` |

### tagResource

- **Signature**: `tagResource(request: AwsIotFleetwise.TagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.TagResourceError>`
- **Wire**: `POST /#TagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.TagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagResource` | `xAmzTargetTagResourceSchema` | `src/models/xamz-target-tag-resource.ts` |

### untagResource

- **Signature**: `untagResource(request: AwsIotFleetwise.UntagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.UntagResourceError>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.UntagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

### updateCampaign

- **Signature**: `updateCampaign(request: AwsIotFleetwise.UpdateCampaignRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.UpdateCampaignError>`
- **Wire**: `POST /#UpdateCampaign`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.UpdateCampaignError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.UpdateCampaignRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateCampaign` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateCampaign` | `xAmzTargetUpdateCampaignSchema` | `src/models/xamz-target-update-campaign.ts` |

### updateDecoderManifest

- **Signature**: `updateDecoderManifest(request: AwsIotFleetwise.UpdateDecoderManifestRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.UpdateDecoderManifestError>`
- **Wire**: `POST /#UpdateDecoderManifest`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.UpdateDecoderManifestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.UpdateDecoderManifestRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateDecoderManifest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateDecoderManifest` | `xAmzTargetUpdateDecoderManifestSchema` | `src/models/xamz-target-update-decoder-manifest.ts` |

### updateFleet

- **Signature**: `updateFleet(request: AwsIotFleetwise.UpdateFleetRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.UpdateFleetError>`
- **Wire**: `POST /#UpdateFleet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.UpdateFleetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.UpdateFleetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateFleet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateFleet` | `xAmzTargetUpdateFleetSchema` | `src/models/xamz-target-update-fleet.ts` |

### updateModelManifest

- **Signature**: `updateModelManifest(request: AwsIotFleetwise.UpdateModelManifestRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.UpdateModelManifestError>`
- **Wire**: `POST /#UpdateModelManifest`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.UpdateModelManifestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.UpdateModelManifestRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateModelManifest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateModelManifest` | `xAmzTargetUpdateModelManifestSchema` | `src/models/xamz-target-update-model-manifest.ts` |

### updateSignalCatalog

- **Signature**: `updateSignalCatalog(request: AwsIotFleetwise.UpdateSignalCatalogRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.UpdateSignalCatalogError>`
- **Wire**: `POST /#UpdateSignalCatalog`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.UpdateSignalCatalogError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.UpdateSignalCatalogRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateSignalCatalog` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateSignalCatalog` | `xAmzTargetUpdateSignalCatalogSchema` | `src/models/xamz-target-update-signal-catalog.ts` |

### updateVehicle

- **Signature**: `updateVehicle(request: AwsIotFleetwise.UpdateVehicleRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsIotFleetwise.UpdateVehicleApiError>`
- **Wire**: `POST /#UpdateVehicle`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `AwsIotFleetwise.UpdateVehicleApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsIotFleetwise.UpdateVehicleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateVehicle` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateVehicle` | `xAmzTargetUpdateVehicleSchema` | `src/models/xamz-target-update-vehicle.ts` |

