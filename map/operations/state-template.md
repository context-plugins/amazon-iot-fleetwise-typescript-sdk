<!-- Generated file — do not edit; regenerated with the SDK. -->

# StateTemplate — operations

Accessor: `client.stateTemplate` · Source: `src/resources/state-template.ts` · 5 operations · Request and error types: namespace `StateTemplate`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-fleetwise`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createStateTemplate

- **Signature**: `createStateTemplate(request: StateTemplate.CreateStateTemplateRequestParams, options?: RequestOptions): ApiPromise<undefined, StateTemplate.CreateStateTemplateError>`
- **Wire**: `POST /#CreateStateTemplate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `StateTemplate.CreateStateTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StateTemplate.CreateStateTemplateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsIoTFleetWiseStateTemplateApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsIoTFleetWiseStateTemplateApi` | `xAmzTargetAwsIoTFleetWiseStateTemplateApiSchema` | `src/models/xamz-target-aws-io-tfleet-wise-state-template-api.ts` |

### deleteStateTemplate

- **Signature**: `deleteStateTemplate(request: StateTemplate.DeleteStateTemplateRequestParams, options?: RequestOptions): ApiPromise<undefined, StateTemplate.DeleteStateTemplateError>`
- **Wire**: `POST /#DeleteStateTemplate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `StateTemplate.DeleteStateTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StateTemplate.DeleteStateTemplateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteStateTemplate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteStateTemplate` | `xAmzTargetDeleteStateTemplateSchema` | `src/models/xamz-target-delete-state-template.ts` |

### getStateTemplate

- **Signature**: `getStateTemplate(request: StateTemplate.GetStateTemplateRequestParams, options?: RequestOptions): ApiPromise<undefined, StateTemplate.GetStateTemplateError>`
- **Wire**: `POST /#GetStateTemplate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `StateTemplate.GetStateTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StateTemplate.GetStateTemplateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetStateTemplate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetStateTemplate` | `xAmzTargetGetStateTemplateSchema` | `src/models/xamz-target-get-state-template.ts` |

### listStateTemplates

- **Signature**: `listStateTemplates(request: StateTemplate.ListStateTemplatesRequestParams, options?: RequestOptions): ApiPromise<undefined, StateTemplate.ListStateTemplatesError>`
- **Wire**: `POST /#ListStateTemplates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `StateTemplate.ListStateTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StateTemplate.ListStateTemplatesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListStateTemplates` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListStateTemplates` | `xAmzTargetListStateTemplatesSchema` | `src/models/xamz-target-list-state-templates.ts` |

### updateStateTemplate

- **Signature**: `updateStateTemplate(request: StateTemplate.UpdateStateTemplateRequestParams, options?: RequestOptions): ApiPromise<undefined, StateTemplate.UpdateStateTemplateError>`
- **Wire**: `POST /#UpdateStateTemplate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `StateTemplate.UpdateStateTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StateTemplate.UpdateStateTemplateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateStateTemplate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateStateTemplate` | `xAmzTargetUpdateStateTemplateSchema` | `src/models/xamz-target-update-state-template.ts` |

