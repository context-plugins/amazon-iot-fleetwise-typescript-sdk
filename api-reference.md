# Reference

> Source: [AmazonIotFleetwiseClient](src/client.ts)

## AwsIotFleetwise

> Source: [AwsIotFleetwise](src/resources/aws-iot-fleetwise.ts)

<details>
<summary><code>associateVehicleFleet(request: AwsIotFleetwise.AssociateVehicleFleetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.AssociateVehicleFleetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds, or associates, a vehicle with a fleet.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.associateVehicleFleet({
    xAmzTarget: XAmzTargetAssociateVehicleFleet.IoTAutobahnControlPlaneAssociateVehicleFleet,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.AssociateVehicleFleetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .associateVehicleFleet({
    xAmzTarget: XAmzTargetAssociateVehicleFleet.IoTAutobahnControlPlaneAssociateVehicleFleet,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAssociateVehicleFleet](src/models/xamz-target-associate-vehicle-fleet.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.associateVehicleFleet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.AssociateVehicleFleetError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.associateVehicleFleet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.AssociateVehicleFleetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchCreateVehicle(request: AwsIotFleetwise.BatchCreateVehicleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.BatchCreateVehicleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a group, or batch, of vehicles. You must specify a decoder manifest and a vehicle model (model manifest) for each vehicle. For more information, see Create multiple vehicles (AWS CLI) in the Amazon Web Services IoT FleetWise Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.batchCreateVehicle({
    xAmzTarget: XAmzTarget.IoTAutobahnControlPlaneBatchCreateVehicle,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.BatchCreateVehicleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .batchCreateVehicle({ xAmzTarget: XAmzTarget.IoTAutobahnControlPlaneBatchCreateVehicle })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.batchCreateVehicle(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.BatchCreateVehicleError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.batchCreateVehicle(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.BatchCreateVehicleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchUpdateVehicle(request: AwsIotFleetwise.BatchUpdateVehicleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.BatchUpdateVehicleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a group, or batch, of vehicles. You must specify a decoder manifest and a vehicle model (model manifest) for each vehicle. For more information, see Update multiple vehicles (AWS CLI) in the Amazon Web Services IoT FleetWise Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.batchUpdateVehicle({
    xAmzTarget: XAmzTargetBatchUpdateVehicle.IoTAutobahnControlPlaneBatchUpdateVehicle,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.BatchUpdateVehicleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .batchUpdateVehicle({ xAmzTarget: XAmzTargetBatchUpdateVehicle.IoTAutobahnControlPlaneBatchUpdateVehicle })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetBatchUpdateVehicle](src/models/xamz-target-batch-update-vehicle.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.batchUpdateVehicle(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.BatchUpdateVehicleError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.batchUpdateVehicle(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.BatchUpdateVehicleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createCampaign(request: AwsIotFleetwise.CreateCampaignRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.CreateCampaignError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an orchestration of data collection rules. The Amazon Web Services IoT FleetWise Edge Agent software running in vehicles uses campaigns to decide how to collect and transfer data to the cloud. You create campaigns in the cloud. After you or your team approve campaigns, Amazon Web Services IoT FleetWise automatically deploys them to vehicles. For more information, see Collect and transfer data with campaigns in the Amazon Web Services IoT FleetWise Developer Guide. Access to certain Amazon Web Services IoT FleetWise features is currently gated. For more information, see Amazon Web Services Region and feature availability in the Amazon Web Services IoT FleetWise Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.createCampaign({
    xAmzTarget: XAmzTargetCreateCampaign.IoTAutobahnControlPlaneCreateCampaign,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.CreateCampaignError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .createCampaign({ xAmzTarget: XAmzTargetCreateCampaign.IoTAutobahnControlPlaneCreateCampaign })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateCampaign](src/models/xamz-target-create-campaign.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.createCampaign(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.CreateCampaignError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.createCampaign(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.CreateCampaignError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createDecoderManifest(request: AwsIotFleetwise.CreateDecoderManifestRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.CreateDecoderManifestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates the decoder manifest associated with a model manifest. To create a decoder manifest, the following must be true: Every signal decoder has a unique name. Each signal decoder is associated with a network interface. Each network interface has a unique ID. The signal decoders are specified in the model manifest.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.createDecoderManifest({
    xAmzTarget: XAmzTargetCreateDecoderManifest.IoTAutobahnControlPlaneCreateDecoderManifest,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.CreateDecoderManifestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .createDecoderManifest({
    xAmzTarget: XAmzTargetCreateDecoderManifest.IoTAutobahnControlPlaneCreateDecoderManifest,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateDecoderManifest](src/models/xamz-target-create-decoder-manifest.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.createDecoderManifest(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.CreateDecoderManifestError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.createDecoderManifest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.CreateDecoderManifestError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createFleet(request: AwsIotFleetwise.CreateFleetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.CreateFleetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a fleet that represents a group of vehicles. You must create both a signal catalog and vehicles before you can create a fleet. For more information, see Fleets in the Amazon Web Services IoT FleetWise Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.createFleet({
    xAmzTarget: XAmzTargetCreateFleet.IoTAutobahnControlPlaneCreateFleet,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.CreateFleetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .createFleet({ xAmzTarget: XAmzTargetCreateFleet.IoTAutobahnControlPlaneCreateFleet })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateFleet](src/models/xamz-target-create-fleet.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.createFleet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.CreateFleetError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.createFleet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.CreateFleetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createModelManifest(request: AwsIotFleetwise.CreateModelManifestRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.CreateModelManifestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a vehicle model (model manifest) that specifies signals (attributes, branches, sensors, and actuators). For more information, see Vehicle models in the Amazon Web Services IoT FleetWise Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.createModelManifest({
    xAmzTarget: XAmzTargetCreateModelManifest.IoTAutobahnControlPlaneCreateModelManifest,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.CreateModelManifestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .createModelManifest({
    xAmzTarget: XAmzTargetCreateModelManifest.IoTAutobahnControlPlaneCreateModelManifest,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateModelManifest](src/models/xamz-target-create-model-manifest.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.createModelManifest(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.CreateModelManifestError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.createModelManifest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.CreateModelManifestError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createSignalCatalog(request: AwsIotFleetwise.CreateSignalCatalogRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.CreateSignalCatalogError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a collection of standardized signals that can be reused to create vehicle models.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.createSignalCatalog({
    xAmzTarget: XAmzTargetCreateSignalCatalog.IoTAutobahnControlPlaneCreateSignalCatalog,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.CreateSignalCatalogError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .createSignalCatalog({
    xAmzTarget: XAmzTargetCreateSignalCatalog.IoTAutobahnControlPlaneCreateSignalCatalog,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateSignalCatalog](src/models/xamz-target-create-signal-catalog.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.createSignalCatalog(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.CreateSignalCatalogError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.createSignalCatalog(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.CreateSignalCatalogError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createVehicle(request: AwsIotFleetwise.CreateVehicleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.CreateVehicleApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a vehicle, which is an instance of a vehicle model (model manifest). Vehicles created from the same vehicle model consist of the same signals inherited from the vehicle model. If you have an existing Amazon Web Services IoT thing, you can use Amazon Web Services IoT FleetWise to create a vehicle and collect data from your thing. For more information, see Create a vehicle (AWS CLI) in the Amazon Web Services IoT FleetWise Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.createVehicle({
    xAmzTarget: XAmzTargetCreateVehicle.IoTAutobahnControlPlaneCreateVehicle,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.CreateVehicleApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .createVehicle({ xAmzTarget: XAmzTargetCreateVehicle.IoTAutobahnControlPlaneCreateVehicle })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateVehicle](src/models/xamz-target-create-vehicle.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.createVehicle(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.CreateVehicleApiError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.createVehicle(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.CreateVehicleApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCampaign(request: AwsIotFleetwise.DeleteCampaignRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.DeleteCampaignError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a data collection campaign. Deleting a campaign suspends all data collection and removes it from any vehicles.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.deleteCampaign({
    xAmzTarget: XAmzTargetDeleteCampaign.IoTAutobahnControlPlaneDeleteCampaign,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.DeleteCampaignError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .deleteCampaign({ xAmzTarget: XAmzTargetDeleteCampaign.IoTAutobahnControlPlaneDeleteCampaign })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteCampaign](src/models/xamz-target-delete-campaign.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.deleteCampaign(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.DeleteCampaignError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.deleteCampaign(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.DeleteCampaignError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDecoderManifest(request: AwsIotFleetwise.DeleteDecoderManifestRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.DeleteDecoderManifestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a decoder manifest. You can't delete a decoder manifest if it has vehicles associated with it.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.deleteDecoderManifest({
    xAmzTarget: XAmzTargetDeleteDecoderManifest.IoTAutobahnControlPlaneDeleteDecoderManifest,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.DeleteDecoderManifestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .deleteDecoderManifest({
    xAmzTarget: XAmzTargetDeleteDecoderManifest.IoTAutobahnControlPlaneDeleteDecoderManifest,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteDecoderManifest](src/models/xamz-target-delete-decoder-manifest.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.deleteDecoderManifest(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.DeleteDecoderManifestError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.deleteDecoderManifest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.DeleteDecoderManifestError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteFleet(request: AwsIotFleetwise.DeleteFleetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.DeleteFleetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a fleet. Before you delete a fleet, all vehicles must be dissociated from the fleet. For more information, see Delete a fleet (AWS CLI) in the Amazon Web Services IoT FleetWise Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.deleteFleet({
    xAmzTarget: XAmzTargetDeleteFleet.IoTAutobahnControlPlaneDeleteFleet,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.DeleteFleetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .deleteFleet({ xAmzTarget: XAmzTargetDeleteFleet.IoTAutobahnControlPlaneDeleteFleet })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteFleet](src/models/xamz-target-delete-fleet.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.deleteFleet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.DeleteFleetError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.deleteFleet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.DeleteFleetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteModelManifest(request: AwsIotFleetwise.DeleteModelManifestRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.DeleteModelManifestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a vehicle model (model manifest).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.deleteModelManifest({
    xAmzTarget: XAmzTargetDeleteModelManifest.IoTAutobahnControlPlaneDeleteModelManifest,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.DeleteModelManifestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .deleteModelManifest({
    xAmzTarget: XAmzTargetDeleteModelManifest.IoTAutobahnControlPlaneDeleteModelManifest,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteModelManifest](src/models/xamz-target-delete-model-manifest.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.deleteModelManifest(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.DeleteModelManifestError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.deleteModelManifest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.DeleteModelManifestError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSignalCatalog(request: AwsIotFleetwise.DeleteSignalCatalogRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.DeleteSignalCatalogError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a signal catalog.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.deleteSignalCatalog({
    xAmzTarget: XAmzTargetDeleteSignalCatalog.IoTAutobahnControlPlaneDeleteSignalCatalog,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.DeleteSignalCatalogError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .deleteSignalCatalog({
    xAmzTarget: XAmzTargetDeleteSignalCatalog.IoTAutobahnControlPlaneDeleteSignalCatalog,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteSignalCatalog](src/models/xamz-target-delete-signal-catalog.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.deleteSignalCatalog(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.DeleteSignalCatalogError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.deleteSignalCatalog(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.DeleteSignalCatalogError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteVehicle(request: AwsIotFleetwise.DeleteVehicleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.DeleteVehicleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a vehicle and removes it from any campaigns.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.deleteVehicle({
    xAmzTarget: XAmzTargetDeleteVehicle.IoTAutobahnControlPlaneDeleteVehicle,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.DeleteVehicleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .deleteVehicle({ xAmzTarget: XAmzTargetDeleteVehicle.IoTAutobahnControlPlaneDeleteVehicle })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteVehicle](src/models/xamz-target-delete-vehicle.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.deleteVehicle(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.DeleteVehicleError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.deleteVehicle(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.DeleteVehicleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateVehicleFleet(request: AwsIotFleetwise.DisassociateVehicleFleetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.DisassociateVehicleFleetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes, or disassociates, a vehicle from a fleet. Disassociating a vehicle from a fleet doesn't delete the vehicle.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.disassociateVehicleFleet({
    xAmzTarget: XAmzTargetDisassociateVehicleFleet.IoTAutobahnControlPlaneDisassociateVehicleFleet,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.DisassociateVehicleFleetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .disassociateVehicleFleet({
    xAmzTarget: XAmzTargetDisassociateVehicleFleet.IoTAutobahnControlPlaneDisassociateVehicleFleet,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisassociateVehicleFleet](src/models/xamz-target-disassociate-vehicle-fleet.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.disassociateVehicleFleet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.DisassociateVehicleFleetError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.disassociateVehicleFleet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.DisassociateVehicleFleetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCampaign(request: AwsIotFleetwise.GetCampaignRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.GetCampaignError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a campaign. Access to certain Amazon Web Services IoT FleetWise features is currently gated. For more information, see Amazon Web Services Region and feature availability in the Amazon Web Services IoT FleetWise Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.getCampaign({
    xAmzTarget: XAmzTargetGetCampaign.IoTAutobahnControlPlaneGetCampaign,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.GetCampaignError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .getCampaign({ xAmzTarget: XAmzTargetGetCampaign.IoTAutobahnControlPlaneGetCampaign })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetCampaign](src/models/xamz-target-get-campaign.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.getCampaign(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.GetCampaignError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.getCampaign(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.GetCampaignError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDecoderManifest(request: AwsIotFleetwise.GetDecoderManifestRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.GetDecoderManifestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a created decoder manifest.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.getDecoderManifest({
    xAmzTarget: XAmzTargetGetDecoderManifest.IoTAutobahnControlPlaneGetDecoderManifest,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.GetDecoderManifestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .getDecoderManifest({ xAmzTarget: XAmzTargetGetDecoderManifest.IoTAutobahnControlPlaneGetDecoderManifest })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDecoderManifest](src/models/xamz-target-get-decoder-manifest.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.getDecoderManifest(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.GetDecoderManifestError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.getDecoderManifest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.GetDecoderManifestError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFleet(request: AwsIotFleetwise.GetFleetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.GetFleetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a fleet.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.getFleet({ xAmzTarget: XAmzTargetGetFleet.IoTAutobahnControlPlaneGetFleet });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.GetFleetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .getFleet({ xAmzTarget: XAmzTargetGetFleet.IoTAutobahnControlPlaneGetFleet })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetFleet](src/models/xamz-target-get-fleet.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.getFleet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.GetFleetError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.getFleet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.GetFleetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLoggingOptions(request: AwsIotFleetwise.GetLoggingOptionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.GetLoggingOptionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the logging options.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.getLoggingOptions({
    xAmzTarget: XAmzTargetGetLoggingOptions.IoTAutobahnControlPlaneGetLoggingOptions,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.GetLoggingOptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .getLoggingOptions({ xAmzTarget: XAmzTargetGetLoggingOptions.IoTAutobahnControlPlaneGetLoggingOptions })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetLoggingOptions](src/models/xamz-target-get-logging-options.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.getLoggingOptions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.GetLoggingOptionsError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.getLoggingOptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.GetLoggingOptionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getModelManifest(request: AwsIotFleetwise.GetModelManifestRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.GetModelManifestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a vehicle model (model manifest).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.getModelManifest({
    xAmzTarget: XAmzTargetGetModelManifest.IoTAutobahnControlPlaneGetModelManifest,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.GetModelManifestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .getModelManifest({ xAmzTarget: XAmzTargetGetModelManifest.IoTAutobahnControlPlaneGetModelManifest })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetModelManifest](src/models/xamz-target-get-model-manifest.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.getModelManifest(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.GetModelManifestError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.getModelManifest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.GetModelManifestError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRegisterAccountStatus(request: AwsIotFleetwise.GetRegisterAccountStatusRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.GetRegisterAccountStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about the status of registering your Amazon Web Services account, IAM, and Amazon Timestream resources so that Amazon Web Services IoT FleetWise can transfer your vehicle data to the Amazon Web Services Cloud. For more information, including step-by-step procedures, see Setting up Amazon Web Services IoT FleetWise. This API operation doesn't require input parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.getRegisterAccountStatus({
    xAmzTarget: XAmzTargetGetRegisterAccountStatus.IoTAutobahnControlPlaneGetRegisterAccountStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.GetRegisterAccountStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .getRegisterAccountStatus({
    xAmzTarget: XAmzTargetGetRegisterAccountStatus.IoTAutobahnControlPlaneGetRegisterAccountStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRegisterAccountStatus](src/models/xamz-target-get-register-account-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.getRegisterAccountStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.GetRegisterAccountStatusError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.getRegisterAccountStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.GetRegisterAccountStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSignalCatalog(request: AwsIotFleetwise.GetSignalCatalogRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.GetSignalCatalogError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a signal catalog.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.getSignalCatalog({
    xAmzTarget: XAmzTargetGetSignalCatalog.IoTAutobahnControlPlaneGetSignalCatalog,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.GetSignalCatalogError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .getSignalCatalog({ xAmzTarget: XAmzTargetGetSignalCatalog.IoTAutobahnControlPlaneGetSignalCatalog })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetSignalCatalog](src/models/xamz-target-get-signal-catalog.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.getSignalCatalog(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.GetSignalCatalogError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.getSignalCatalog(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.GetSignalCatalogError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getVehicle(request: AwsIotFleetwise.GetVehicleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.GetVehicleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a vehicle.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.getVehicle({
    xAmzTarget: XAmzTargetGetVehicle.IoTAutobahnControlPlaneGetVehicle,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.GetVehicleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .getVehicle({ xAmzTarget: XAmzTargetGetVehicle.IoTAutobahnControlPlaneGetVehicle })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetVehicle](src/models/xamz-target-get-vehicle.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.getVehicle(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.GetVehicleError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.getVehicle(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.GetVehicleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getVehicleStatus(request: AwsIotFleetwise.GetVehicleStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.GetVehicleStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about the status of campaigns, decoder manifests, or state templates associated with a vehicle.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.getVehicleStatus({
    xAmzTarget: XAmzTargetGetVehicleStatus.IoTAutobahnControlPlaneGetVehicleStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.GetVehicleStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .getVehicleStatus({ xAmzTarget: XAmzTargetGetVehicleStatus.IoTAutobahnControlPlaneGetVehicleStatus })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetVehicleStatus](src/models/xamz-target-get-vehicle-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.getVehicleStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.GetVehicleStatusError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.getVehicleStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.GetVehicleStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>importDecoderManifest(request: AwsIotFleetwise.ImportDecoderManifestRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.ImportDecoderManifestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a decoder manifest using your existing CAN DBC file from your local device. The CAN signal name must be unique and not repeated across CAN message definitions in a .dbc file.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.importDecoderManifest({
    xAmzTarget: XAmzTargetImportDecoderManifest.IoTAutobahnControlPlaneImportDecoderManifest,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.ImportDecoderManifestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .importDecoderManifest({
    xAmzTarget: XAmzTargetImportDecoderManifest.IoTAutobahnControlPlaneImportDecoderManifest,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetImportDecoderManifest](src/models/xamz-target-import-decoder-manifest.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.importDecoderManifest(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.ImportDecoderManifestError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.importDecoderManifest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.ImportDecoderManifestError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>importSignalCatalog(request: AwsIotFleetwise.ImportSignalCatalogRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.ImportSignalCatalogError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a signal catalog using your existing VSS formatted content from your local device.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.importSignalCatalog({
    xAmzTarget: XAmzTargetImportSignalCatalog.IoTAutobahnControlPlaneImportSignalCatalog,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.ImportSignalCatalogError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .importSignalCatalog({
    xAmzTarget: XAmzTargetImportSignalCatalog.IoTAutobahnControlPlaneImportSignalCatalog,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetImportSignalCatalog](src/models/xamz-target-import-signal-catalog.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.importSignalCatalog(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.ImportSignalCatalogError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.importSignalCatalog(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.ImportSignalCatalogError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCampaigns(request: AwsIotFleetwise.ListCampaignsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.ListCampaignsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists information about created campaigns. This API operation uses pagination. Specify the nextToken parameter in the request to return more results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.listCampaigns({
    xAmzTarget: XAmzTargetListCampaigns.IoTAutobahnControlPlaneListCampaigns,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.ListCampaignsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .listCampaigns({ xAmzTarget: XAmzTargetListCampaigns.IoTAutobahnControlPlaneListCampaigns })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListCampaigns](src/models/xamz-target-list-campaigns.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.listCampaigns(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.ListCampaignsError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.listCampaigns(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.ListCampaignsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDecoderManifestNetworkInterfaces(request: AwsIotFleetwise.ListDecoderManifestNetworkInterfacesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.ListDecoderManifestNetworkInterfacesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the network interfaces specified in a decoder manifest. This API operation uses pagination. Specify the nextToken parameter in the request to return more results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.listDecoderManifestNetworkInterfaces({
    xAmzTarget:
      XAmzTargetListDecoderManifestNetworkInterfaces.IoTAutobahnControlPlaneListDecoderManifestNetworkInterfaces,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.ListDecoderManifestNetworkInterfacesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .listDecoderManifestNetworkInterfaces({
    xAmzTarget:
      XAmzTargetListDecoderManifestNetworkInterfaces.IoTAutobahnControlPlaneListDecoderManifestNetworkInterfaces,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListDecoderManifestNetworkInterfaces](src/models/xamz-target-list-decoder-manifest-network-interfaces.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.listDecoderManifestNetworkInterfaces(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.ListDecoderManifestNetworkInterfacesError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.listDecoderManifestNetworkInterfaces(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.ListDecoderManifestNetworkInterfacesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDecoderManifestSignals(request: AwsIotFleetwise.ListDecoderManifestSignalsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.ListDecoderManifestSignalsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A list of information about signal decoders specified in a decoder manifest. This API operation uses pagination. Specify the nextToken parameter in the request to return more results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.listDecoderManifestSignals({
    xAmzTarget: XAmzTargetListDecoderManifestSignals.IoTAutobahnControlPlaneListDecoderManifestSignals,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.ListDecoderManifestSignalsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .listDecoderManifestSignals({
    xAmzTarget: XAmzTargetListDecoderManifestSignals.IoTAutobahnControlPlaneListDecoderManifestSignals,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListDecoderManifestSignals](src/models/xamz-target-list-decoder-manifest-signals.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.listDecoderManifestSignals(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.ListDecoderManifestSignalsError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.listDecoderManifestSignals(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.ListDecoderManifestSignalsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDecoderManifests(request: AwsIotFleetwise.ListDecoderManifestsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.ListDecoderManifestsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists decoder manifests. This API operation uses pagination. Specify the nextToken parameter in the request to return more results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.listDecoderManifests({
    xAmzTarget: XAmzTargetListDecoderManifests.IoTAutobahnControlPlaneListDecoderManifests,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.ListDecoderManifestsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .listDecoderManifests({
    xAmzTarget: XAmzTargetListDecoderManifests.IoTAutobahnControlPlaneListDecoderManifests,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListDecoderManifests](src/models/xamz-target-list-decoder-manifests.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.listDecoderManifests(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.ListDecoderManifestsError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.listDecoderManifests(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.ListDecoderManifestsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFleets(request: AwsIotFleetwise.ListFleetsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.ListFleetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information for each created fleet in an Amazon Web Services account. This API operation uses pagination. Specify the nextToken parameter in the request to return more results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.listFleets({
    xAmzTarget: XAmzTargetListFleets.IoTAutobahnControlPlaneListFleets,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.ListFleetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .listFleets({ xAmzTarget: XAmzTargetListFleets.IoTAutobahnControlPlaneListFleets })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListFleets](src/models/xamz-target-list-fleets.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.listFleets(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.ListFleetsError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.listFleets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.ListFleetsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFleetsForVehicle(request: AwsIotFleetwise.ListFleetsForVehicleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.ListFleetsForVehicleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of IDs for all fleets that the vehicle is associated with. This API operation uses pagination. Specify the nextToken parameter in the request to return more results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.listFleetsForVehicle({
    xAmzTarget: XAmzTargetListFleetsForVehicle.IoTAutobahnControlPlaneListFleetsForVehicle,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.ListFleetsForVehicleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .listFleetsForVehicle({
    xAmzTarget: XAmzTargetListFleetsForVehicle.IoTAutobahnControlPlaneListFleetsForVehicle,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListFleetsForVehicle](src/models/xamz-target-list-fleets-for-vehicle.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.listFleetsForVehicle(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.ListFleetsForVehicleError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.listFleetsForVehicle(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.ListFleetsForVehicleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listModelManifestNodes(request: AwsIotFleetwise.ListModelManifestNodesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.ListModelManifestNodesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists information about nodes specified in a vehicle model (model manifest). This API operation uses pagination. Specify the nextToken parameter in the request to return more results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.listModelManifestNodes({
    xAmzTarget: XAmzTargetListModelManifestNodes.IoTAutobahnControlPlaneListModelManifestNodes,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.ListModelManifestNodesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .listModelManifestNodes({
    xAmzTarget: XAmzTargetListModelManifestNodes.IoTAutobahnControlPlaneListModelManifestNodes,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListModelManifestNodes](src/models/xamz-target-list-model-manifest-nodes.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.listModelManifestNodes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.ListModelManifestNodesError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.listModelManifestNodes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.ListModelManifestNodesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listModelManifests(request: AwsIotFleetwise.ListModelManifestsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.ListModelManifestsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of vehicle models (model manifests). This API operation uses pagination. Specify the nextToken parameter in the request to return more results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.listModelManifests({
    xAmzTarget: XAmzTargetListModelManifests.IoTAutobahnControlPlaneListModelManifests,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.ListModelManifestsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .listModelManifests({ xAmzTarget: XAmzTargetListModelManifests.IoTAutobahnControlPlaneListModelManifests })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListModelManifests](src/models/xamz-target-list-model-manifests.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.listModelManifests(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.ListModelManifestsError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.listModelManifests(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.ListModelManifestsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSignalCatalogNodes(request: AwsIotFleetwise.ListSignalCatalogNodesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.ListSignalCatalogNodesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists of information about the signals (nodes) specified in a signal catalog. This API operation uses pagination. Specify the nextToken parameter in the request to return more results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.listSignalCatalogNodes({
    xAmzTarget: XAmzTargetListSignalCatalogNodes.IoTAutobahnControlPlaneListSignalCatalogNodes,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.ListSignalCatalogNodesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .listSignalCatalogNodes({
    xAmzTarget: XAmzTargetListSignalCatalogNodes.IoTAutobahnControlPlaneListSignalCatalogNodes,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListSignalCatalogNodes](src/models/xamz-target-list-signal-catalog-nodes.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.listSignalCatalogNodes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.ListSignalCatalogNodesError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.listSignalCatalogNodes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.ListSignalCatalogNodesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSignalCatalogs(request: AwsIotFleetwise.ListSignalCatalogsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.ListSignalCatalogsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all the created signal catalogs in an Amazon Web Services account. You can use to list information about each signal (node) specified in a signal catalog. This API operation uses pagination. Specify the nextToken parameter in the request to return more results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.listSignalCatalogs({
    xAmzTarget: XAmzTargetListSignalCatalogs.IoTAutobahnControlPlaneListSignalCatalogs,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.ListSignalCatalogsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .listSignalCatalogs({ xAmzTarget: XAmzTargetListSignalCatalogs.IoTAutobahnControlPlaneListSignalCatalogs })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListSignalCatalogs](src/models/xamz-target-list-signal-catalogs.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.listSignalCatalogs(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.ListSignalCatalogsError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.listSignalCatalogs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.ListSignalCatalogsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: AwsIotFleetwise.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the tags (metadata) you have assigned to the resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.IoTAutobahnControlPlaneListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.IoTAutobahnControlPlaneListTagsForResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsForResource](src/models/xamz-target-list-tags-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.listTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.ListTagsForResourceError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listVehicles(request: AwsIotFleetwise.ListVehiclesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.ListVehiclesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of summaries of created vehicles. This API operation uses pagination. Specify the nextToken parameter in the request to return more results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.listVehicles({
    xAmzTarget: XAmzTargetListVehicles.IoTAutobahnControlPlaneListVehicles,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.ListVehiclesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .listVehicles({ xAmzTarget: XAmzTargetListVehicles.IoTAutobahnControlPlaneListVehicles })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListVehicles](src/models/xamz-target-list-vehicles.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.listVehicles(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.ListVehiclesError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.listVehicles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.ListVehiclesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listVehiclesInFleet(request: AwsIotFleetwise.ListVehiclesInFleetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.ListVehiclesInFleetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of summaries of all vehicles associated with a fleet. This API operation uses pagination. Specify the nextToken parameter in the request to return more results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.listVehiclesInFleet({
    xAmzTarget: XAmzTargetListVehiclesInFleet.IoTAutobahnControlPlaneListVehiclesInFleet,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.ListVehiclesInFleetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .listVehiclesInFleet({
    xAmzTarget: XAmzTargetListVehiclesInFleet.IoTAutobahnControlPlaneListVehiclesInFleet,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListVehiclesInFleet](src/models/xamz-target-list-vehicles-in-fleet.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.listVehiclesInFleet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.ListVehiclesInFleetError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.listVehiclesInFleet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.ListVehiclesInFleetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putLoggingOptions(request: AwsIotFleetwise.PutLoggingOptionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.PutLoggingOptionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates the logging option.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.putLoggingOptions({
    xAmzTarget: XAmzTargetPutLoggingOptions.IoTAutobahnControlPlanePutLoggingOptions,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.PutLoggingOptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .putLoggingOptions({ xAmzTarget: XAmzTargetPutLoggingOptions.IoTAutobahnControlPlanePutLoggingOptions })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutLoggingOptions](src/models/xamz-target-put-logging-options.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.putLoggingOptions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.PutLoggingOptionsError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.putLoggingOptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.PutLoggingOptionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerAccount(request: AwsIotFleetwise.RegisterAccountRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.RegisterAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API operation contains deprecated parameters. Register your account again without the Timestream resources parameter so that Amazon Web Services IoT FleetWise can remove the Timestream metadata stored. You should then pass the data destination into the CreateCampaign API operation. You must delete any existing campaigns that include an empty data destination before you register your account again. For more information, see the DeleteCampaign API operation. If you want to delete the Timestream inline policy from the service-linked role, such as to mitigate an overly permissive policy, you must first delete any existing campaigns. Then delete the service-linked role and register your account again to enable CloudWatch metrics. For more information, see DeleteServiceLinkedRole in the Identity and Access Management API Reference. Registers your Amazon Web Services account, IAM, and Amazon Timestream resources so Amazon Web Services IoT FleetWise can transfer your vehicle data to the Amazon Web Services Cloud. For more information, including step-by-step procedures, see Setting up Amazon Web Services IoT FleetWise. An Amazon Web Services account is not the same thing as a "user." A

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.registerAccount({
    xAmzTarget: XAmzTargetRegisterAccount.IoTAutobahnControlPlaneRegisterAccount,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.RegisterAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .registerAccount({ xAmzTarget: XAmzTargetRegisterAccount.IoTAutobahnControlPlaneRegisterAccount })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRegisterAccount](src/models/xamz-target-register-account.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.registerAccount(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.RegisterAccountError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.registerAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.RegisterAccountError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: AwsIotFleetwise.TagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds to or modifies the tags of the given resource. Tags are metadata which can be used to manage a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.tagResource({
    xAmzTarget: XAmzTargetTagResource.IoTAutobahnControlPlaneTagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .tagResource({ xAmzTarget: XAmzTargetTagResource.IoTAutobahnControlPlaneTagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.tagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.TagResourceError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.TagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: AwsIotFleetwise.UntagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the given tags (metadata) from the resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.untagResource({
    xAmzTarget: XAmzTargetUntagResource.IoTAutobahnControlPlaneUntagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .untagResource({ xAmzTarget: XAmzTargetUntagResource.IoTAutobahnControlPlaneUntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.untagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.UntagResourceError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.UntagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCampaign(request: AwsIotFleetwise.UpdateCampaignRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.UpdateCampaignError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a campaign.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.updateCampaign({
    xAmzTarget: XAmzTargetUpdateCampaign.IoTAutobahnControlPlaneUpdateCampaign,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.UpdateCampaignError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .updateCampaign({ xAmzTarget: XAmzTargetUpdateCampaign.IoTAutobahnControlPlaneUpdateCampaign })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateCampaign](src/models/xamz-target-update-campaign.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.updateCampaign(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.UpdateCampaignError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.updateCampaign(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.UpdateCampaignError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDecoderManifest(request: AwsIotFleetwise.UpdateDecoderManifestRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.UpdateDecoderManifestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a decoder manifest. A decoder manifest can only be updated when the status is DRAFT. Only ACTIVE decoder manifests can be associated with vehicles.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.updateDecoderManifest({
    xAmzTarget: XAmzTargetUpdateDecoderManifest.IoTAutobahnControlPlaneUpdateDecoderManifest,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.UpdateDecoderManifestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .updateDecoderManifest({
    xAmzTarget: XAmzTargetUpdateDecoderManifest.IoTAutobahnControlPlaneUpdateDecoderManifest,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateDecoderManifest](src/models/xamz-target-update-decoder-manifest.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.updateDecoderManifest(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.UpdateDecoderManifestError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.updateDecoderManifest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.UpdateDecoderManifestError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFleet(request: AwsIotFleetwise.UpdateFleetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.UpdateFleetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the description of an existing fleet.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.updateFleet({
    xAmzTarget: XAmzTargetUpdateFleet.IoTAutobahnControlPlaneUpdateFleet,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.UpdateFleetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .updateFleet({ xAmzTarget: XAmzTargetUpdateFleet.IoTAutobahnControlPlaneUpdateFleet })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateFleet](src/models/xamz-target-update-fleet.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.updateFleet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.UpdateFleetError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.updateFleet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.UpdateFleetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateModelManifest(request: AwsIotFleetwise.UpdateModelManifestRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.UpdateModelManifestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a vehicle model (model manifest). If created vehicles are associated with a vehicle model, it can't be updated.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.updateModelManifest({
    xAmzTarget: XAmzTargetUpdateModelManifest.IoTAutobahnControlPlaneUpdateModelManifest,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.UpdateModelManifestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .updateModelManifest({
    xAmzTarget: XAmzTargetUpdateModelManifest.IoTAutobahnControlPlaneUpdateModelManifest,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateModelManifest](src/models/xamz-target-update-model-manifest.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.updateModelManifest(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.UpdateModelManifestError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.updateModelManifest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.UpdateModelManifestError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSignalCatalog(request: AwsIotFleetwise.UpdateSignalCatalogRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.UpdateSignalCatalogError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a signal catalog.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.updateSignalCatalog({
    xAmzTarget: XAmzTargetUpdateSignalCatalog.IoTAutobahnControlPlaneUpdateSignalCatalog,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.UpdateSignalCatalogError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .updateSignalCatalog({
    xAmzTarget: XAmzTargetUpdateSignalCatalog.IoTAutobahnControlPlaneUpdateSignalCatalog,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateSignalCatalog](src/models/xamz-target-update-signal-catalog.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.updateSignalCatalog(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.UpdateSignalCatalogError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.updateSignalCatalog(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.UpdateSignalCatalogError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateVehicle(request: AwsIotFleetwise.UpdateVehicleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsIotFleetwise.UpdateVehicleApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a vehicle. Access to certain Amazon Web Services IoT FleetWise features is currently gated. For more information, see Amazon Web Services Region and feature availability in the Amazon Web Services IoT FleetWise Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsIotFleetwise.updateVehicle({
    xAmzTarget: XAmzTargetUpdateVehicle.IoTAutobahnControlPlaneUpdateVehicle,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsIotFleetwise.UpdateVehicleApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsIotFleetwise
  .updateVehicle({ xAmzTarget: XAmzTargetUpdateVehicle.IoTAutobahnControlPlaneUpdateVehicle })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateVehicle](src/models/xamz-target-update-vehicle.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsIotFleetwise.updateVehicle(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsIotFleetwise.UpdateVehicleApiError](src/resources/aws-iot-fleetwise.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsIotFleetwise.updateVehicle(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsIotFleetwise.UpdateVehicleApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>getEncryptionConfiguration(request: Operations.GetEncryptionConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetEncryptionConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the encryption configuration for resources and data in Amazon Web Services IoT FleetWise.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getEncryptionConfiguration({
    xAmzTarget: XAmzTargetAwsIoTFleetWiseOperationsApi.IoTAutobahnControlPlaneGetEncryptionConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetEncryptionConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getEncryptionConfiguration({
    xAmzTarget: XAmzTargetAwsIoTFleetWiseOperationsApi.IoTAutobahnControlPlaneGetEncryptionConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsIoTFleetWiseOperationsApi](src/models/xamz-target-aws-io-tfleet-wise-operations-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getEncryptionConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetEncryptionConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getEncryptionConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetEncryptionConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putEncryptionConfiguration(request: Operations.PutEncryptionConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutEncryptionConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates the encryption configuration. Amazon Web Services IoT FleetWise can encrypt your data and resources using an Amazon Web Services managed key. Or, you can use a KMS key that you own and manage. For more information, see Data encryption in the Amazon Web Services IoT FleetWise Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putEncryptionConfiguration({
    xAmzTarget: XAmzTargetPutEncryptionConfiguration.IoTAutobahnControlPlanePutEncryptionConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutEncryptionConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putEncryptionConfiguration({
    xAmzTarget: XAmzTargetPutEncryptionConfiguration.IoTAutobahnControlPlanePutEncryptionConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutEncryptionConfiguration](src/models/xamz-target-put-encryption-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putEncryptionConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutEncryptionConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putEncryptionConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutEncryptionConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## StateTemplate

> Source: [StateTemplate](src/resources/state-template.ts)

<details>
<summary><code>createStateTemplate(request: StateTemplate.CreateStateTemplateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, StateTemplate.CreateStateTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a state template. State templates contain state properties, which are signals that belong to a signal catalog that is synchronized between the Amazon Web Services IoT FleetWise Edge and the Amazon Web Services Cloud. Access to certain Amazon Web Services IoT FleetWise features is currently gated. For more information, see Amazon Web Services Region and feature availability in the Amazon Web Services IoT FleetWise Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stateTemplate.createStateTemplate({
    xAmzTarget: XAmzTargetAwsIoTFleetWiseStateTemplateApi.IoTAutobahnControlPlaneCreateStateTemplate,
  });
} catch (err) {
  // TODO: Handle 'err' of type StateTemplate.CreateStateTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stateTemplate
  .createStateTemplate({
    xAmzTarget: XAmzTargetAwsIoTFleetWiseStateTemplateApi.IoTAutobahnControlPlaneCreateStateTemplate,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsIoTFleetWiseStateTemplateApi](src/models/xamz-target-aws-io-tfleet-wise-state-template-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stateTemplate.createStateTemplate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StateTemplate.CreateStateTemplateError](src/resources/state-template.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stateTemplate.createStateTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StateTemplate.CreateStateTemplateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteStateTemplate(request: StateTemplate.DeleteStateTemplateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, StateTemplate.DeleteStateTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a state template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stateTemplate.deleteStateTemplate({
    xAmzTarget: XAmzTargetDeleteStateTemplate.IoTAutobahnControlPlaneDeleteStateTemplate,
  });
} catch (err) {
  // TODO: Handle 'err' of type StateTemplate.DeleteStateTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stateTemplate
  .deleteStateTemplate({
    xAmzTarget: XAmzTargetDeleteStateTemplate.IoTAutobahnControlPlaneDeleteStateTemplate,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteStateTemplate](src/models/xamz-target-delete-state-template.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stateTemplate.deleteStateTemplate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StateTemplate.DeleteStateTemplateError](src/resources/state-template.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stateTemplate.deleteStateTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StateTemplate.DeleteStateTemplateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStateTemplate(request: StateTemplate.GetStateTemplateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, StateTemplate.GetStateTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a state template. Access to certain Amazon Web Services IoT FleetWise features is currently gated. For more information, see Amazon Web Services Region and feature availability in the Amazon Web Services IoT FleetWise Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stateTemplate.getStateTemplate({
    xAmzTarget: XAmzTargetGetStateTemplate.IoTAutobahnControlPlaneGetStateTemplate,
  });
} catch (err) {
  // TODO: Handle 'err' of type StateTemplate.GetStateTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stateTemplate
  .getStateTemplate({ xAmzTarget: XAmzTargetGetStateTemplate.IoTAutobahnControlPlaneGetStateTemplate })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetStateTemplate](src/models/xamz-target-get-state-template.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stateTemplate.getStateTemplate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StateTemplate.GetStateTemplateError](src/resources/state-template.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stateTemplate.getStateTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StateTemplate.GetStateTemplateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listStateTemplates(request: StateTemplate.ListStateTemplatesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, StateTemplate.ListStateTemplatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists information about created state templates. Access to certain Amazon Web Services IoT FleetWise features is currently gated. For more information, see Amazon Web Services Region and feature availability in the Amazon Web Services IoT FleetWise Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stateTemplate.listStateTemplates({
    xAmzTarget: XAmzTargetListStateTemplates.IoTAutobahnControlPlaneListStateTemplates,
  });
} catch (err) {
  // TODO: Handle 'err' of type StateTemplate.ListStateTemplatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stateTemplate
  .listStateTemplates({ xAmzTarget: XAmzTargetListStateTemplates.IoTAutobahnControlPlaneListStateTemplates })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListStateTemplates](src/models/xamz-target-list-state-templates.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stateTemplate.listStateTemplates(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StateTemplate.ListStateTemplatesError](src/resources/state-template.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stateTemplate.listStateTemplates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StateTemplate.ListStateTemplatesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateStateTemplate(request: StateTemplate.UpdateStateTemplateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, StateTemplate.UpdateStateTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a state template. Access to certain Amazon Web Services IoT FleetWise features is currently gated. For more information, see Amazon Web Services Region and feature availability in the Amazon Web Services IoT FleetWise Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stateTemplate.updateStateTemplate({
    xAmzTarget: XAmzTargetUpdateStateTemplate.IoTAutobahnControlPlaneUpdateStateTemplate,
  });
} catch (err) {
  // TODO: Handle 'err' of type StateTemplate.UpdateStateTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stateTemplate
  .updateStateTemplate({
    xAmzTarget: XAmzTargetUpdateStateTemplate.IoTAutobahnControlPlaneUpdateStateTemplate,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateStateTemplate](src/models/xamz-target-update-state-template.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stateTemplate.updateStateTemplate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StateTemplate.UpdateStateTemplateError](src/resources/state-template.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stateTemplate.updateStateTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StateTemplate.UpdateStateTemplateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotFleetwiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

