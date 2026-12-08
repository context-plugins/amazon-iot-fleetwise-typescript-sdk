<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 2 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-fleetwise`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getEncryptionConfiguration

- **Signature**: `getEncryptionConfiguration(request: Operations.GetEncryptionConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetEncryptionConfigurationError>`
- **Wire**: `POST /#GetEncryptionConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `Operations.GetEncryptionConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetEncryptionConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsIoTFleetWiseOperationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsIoTFleetWiseOperationsApi` | `xAmzTargetAwsIoTFleetWiseOperationsApiSchema` | `src/models/xamz-target-aws-io-tfleet-wise-operations-api.ts` |

### putEncryptionConfiguration

- **Signature**: `putEncryptionConfiguration(request: Operations.PutEncryptionConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutEncryptionConfigurationError>`
- **Wire**: `POST /#PutEncryptionConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotFleetwiseError` with `kind: "api"`, an instance of `Operations.PutEncryptionConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutEncryptionConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutEncryptionConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutEncryptionConfiguration` | `xAmzTargetPutEncryptionConfigurationSchema` | `src/models/xamz-target-put-encryption-configuration.ts` |

