import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { collectionSchemeSchema, type CollectionScheme } from "./collection-scheme.js";
import {
  compressionGetCampaignResponseSchema,
  type CompressionGetCampaignResponse,
} from "./compression-get-campaign-response.js";
import { dataDestinationConfigSchema, type DataDestinationConfig } from "./data-destination-config.js";
import { dataPartitionSchema, type DataPartition } from "./data-partition.js";
import {
  diagnosticsModeGetCampaignResponseSchema,
  type DiagnosticsModeGetCampaignResponse,
} from "./diagnostics-mode-get-campaign-response.js";
import { signalFetchInformationSchema, type SignalFetchInformation } from "./signal-fetch-information.js";
import { signalInformationSchema, type SignalInformation } from "./signal-information.js";
import {
  spoolingModeGetCampaignResponseSchema,
  type SpoolingModeGetCampaignResponse,
} from "./spooling-mode-get-campaign-response.js";
import {
  statusGetCampaignResponseSchema,
  type StatusGetCampaignResponse,
} from "./status-get-campaign-response.js";

export type GetCampaignResponse = {
  /** The name of the campaign. */
  name?: string;
  /** The Amazon Resource Name (ARN) of the campaign. */
  arn?: string;
  /** The description of the campaign. */
  description?: string;
  /** The ARN of a signal catalog. */
  signalCatalogArn?: string;
  /** The ARN of the vehicle or the fleet targeted by the campaign. */
  targetArn?: string;
  /**
   * The state of the campaign. The status can be one of: CREATING, WAITING_FOR_APPROVAL, RUNNING,
   * and SUSPENDED.
   */
  status?: StatusGetCampaignResponse;
  /** The time, in milliseconds, to deliver a campaign after it was approved. */
  startTime?: Date;
  /**
   * The time the campaign expires, in seconds since epoch (January 1, 1970 at midnight UTC time).
   * Vehicle data won't be collected after the campaign expires.
   */
  expiryTime?: Date;
  /**
   * How long (in seconds) to collect raw data after a triggering event initiates the collection.
   */
  postTriggerCollectionDuration?: number;
  /** Option for a vehicle to send diagnostic trouble codes to Amazon Web Services IoT FleetWise. */
  diagnosticsMode?: DiagnosticsModeGetCampaignResponse;
  /**
   * Whether to store collected data after a vehicle lost a connection with the cloud. After a
   * connection is re-established, the data is automatically forwarded to Amazon Web Services IoT
   * FleetWise.
   */
  spoolingMode?: SpoolingModeGetCampaignResponse;
  /**
   * Whether to compress signals before transmitting data to Amazon Web Services IoT FleetWise. If
   * OFF is specified, the signals aren't compressed. If it's not specified, SNAPPY is used.
   */
  compression?: CompressionGetCampaignResponse;
  /**
   * A number indicating the priority of one campaign over another campaign for a certain vehicle or
   * fleet. A campaign with the lowest value is deployed to vehicles before any other campaigns.
   */
  priority?: number;
  /** Information about a list of signals to collect data on. */
  signalsToCollect?: SignalInformation[];
  /** Exactly one member is set. */
  collectionScheme?: CollectionScheme;
  /** A list of vehicle attributes associated with the campaign. */
  dataExtraDimensions?: string[];
  /**
   * The time the campaign was created in seconds since epoch (January 1, 1970 at midnight UTC
   * time).
   */
  creationTime?: Date;
  /** The last time the campaign was modified. */
  lastModificationTime?: Date;
  /**
   * The destination where the campaign sends data. You can send data to an MQTT topic, or store it
   * in Amazon S3 or Amazon Timestream. MQTT is the publish/subscribe messaging protocol used by
   * Amazon Web Services IoT to communicate with your devices. Amazon S3 optimizes the cost of data
   * storage and provides additional mechanisms to use vehicle data, such as data lakes, centralized
   * data storage, data processing pipelines, and analytics. You can use Amazon Timestream to access
   * and analyze time series data, and Timestream to query vehicle data so that you can identify
   * trends and patterns.
   */
  dataDestinationConfigs?: DataDestinationConfig[];
  /** The data partitions associated with the signals collected from the vehicle. */
  dataPartitions?: DataPartition[];
  /** Information about a list of signals to fetch data from. */
  signalsToFetch?: SignalFetchInformation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCampaignResponseSchema: Schema<GetCampaignResponse> = s.object<GetCampaignResponse>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    description: s.optional(s.string()),
    signalCatalogArn: s.optional(s.string()),
    targetArn: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusGetCampaignResponseSchema)),
    startTime: s.optional(s.dateTime()),
    expiryTime: s.optional(s.dateTime()),
    postTriggerCollectionDuration: s.optional(s.int()),
    diagnosticsMode: s.optional(s.lazy(() => diagnosticsModeGetCampaignResponseSchema)),
    spoolingMode: s.optional(s.lazy(() => spoolingModeGetCampaignResponseSchema)),
    compression: s.optional(s.lazy(() => compressionGetCampaignResponseSchema)),
    priority: s.optional(s.int()),
    signalsToCollect: s.optional(s.array(s.lazy(() => signalInformationSchema))),
    collectionScheme: s.optional(s.lazy(() => collectionSchemeSchema)),
    dataExtraDimensions: s.optional(s.array(s.string())),
    creationTime: s.optional(s.dateTime()),
    lastModificationTime: s.optional(s.dateTime()),
    dataDestinationConfigs: s.optional(s.array(s.lazy(() => dataDestinationConfigSchema))),
    dataPartitions: s.optional(s.array(s.lazy(() => dataPartitionSchema))),
    signalsToFetch: s.optional(s.array(s.lazy(() => signalFetchInformationSchema))),
  },
  { additionalProperties: s.json() },
);
