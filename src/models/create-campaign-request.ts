import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { collectionSchemeSchema, type CollectionScheme } from "./collection-scheme.js";
import { compressionSchema, type Compression } from "./compression.js";
import { dataDestinationConfigSchema, type DataDestinationConfig } from "./data-destination-config.js";
import { dataPartitionSchema, type DataPartition } from "./data-partition.js";
import { diagnosticsModeSchema, type DiagnosticsMode } from "./diagnostics-mode.js";
import { signalFetchInformationSchema, type SignalFetchInformation } from "./signal-fetch-information.js";
import { signalInformationSchema, type SignalInformation } from "./signal-information.js";
import { spoolingModeSchema, type SpoolingMode } from "./spooling-mode.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateCampaignRequest = {
  /** The name of the campaign to create. */
  name: string;
  /** An optional description of the campaign to help identify its purpose. */
  description?: string;
  /** The Amazon Resource Name (ARN) of the signal catalog to associate with the campaign. */
  signalCatalogArn: string;
  /** The ARN of the vehicle or fleet to deploy a campaign to. */
  targetArn: string;
  /**
   * The time, in milliseconds, to deliver a campaign after it was approved. If it's not specified,
   * 0 is used. Default: 0
   */
  startTime?: Date;
  /**
   * The time the campaign expires, in seconds since epoch (January 1, 1970 at midnight UTC time).
   * Vehicle data isn't collected after the campaign expires. Default: 253402214400 (December 31,
   * 9999, 00:00:00 UTC)
   */
  expiryTime?: Date;
  /**
   * How long (in milliseconds) to collect raw data after a triggering event initiates the
   * collection. If it's not specified, 0 is used. Default: 0
   */
  postTriggerCollectionDuration?: number;
  /**
   * Option for a vehicle to send diagnostic trouble codes to Amazon Web Services IoT FleetWise. If
   * you want to send diagnostic trouble codes, use SEND_ACTIVE_DTCS. If it's not specified, OFF is
   * used. Default: OFF
   */
  diagnosticsMode?: DiagnosticsMode;
  /**
   * Determines whether to store collected data after a vehicle lost a connection with the cloud.
   * After a connection is re-established, the data is automatically forwarded to Amazon Web
   * Services IoT FleetWise. If you want to store collected data when a vehicle loses connection
   * with the cloud, use TO_DISK. If it's not specified, OFF is used. Default: OFF
   */
  spoolingMode?: SpoolingMode;
  /**
   * Determines whether to compress signals before transmitting data to Amazon Web Services IoT
   * FleetWise. If you don't want to compress the signals, use OFF. If it's not specified, SNAPPY is
   * used. Default: SNAPPY
   */
  compression?: Compression;
  /**
   * A number indicating the priority of one campaign over another campaign for a certain vehicle or
   * fleet. A campaign with the lowest value is deployed to vehicles before any other campaigns. If
   * it's not specified, 0 is used. Default: 0
   */
  priority?: number;
  /**
   * A list of information about signals to collect. If you upload a signal as a condition in a data
   * partition for a campaign, then those same signals must be included in signalsToCollect.
   */
  signalsToCollect?: SignalInformation[];
  /** Exactly one member is set. */
  collectionScheme: CollectionScheme;
  /**
   * A list of vehicle attributes to associate with a campaign. Enrich the data with specified
   * vehicle attributes. For example, add make and model to the campaign, and Amazon Web Services
   * IoT FleetWise will associate the data with those attributes as dimensions in Amazon Timestream.
   * You can then query the data against make and model. Default: An empty array
   */
  dataExtraDimensions?: string[];
  /** Metadata that can be used to manage the campaign. */
  tags?: Tag[];
  /**
   * The destination where the campaign sends data. You can send data to an MQTT topic, or store it
   * in Amazon S3 or Amazon Timestream. MQTT is the publish/subscribe messaging protocol used by
   * Amazon Web Services IoT to communicate with your devices. Amazon S3 optimizes the cost of data
   * storage and provides additional mechanisms to use vehicle data, such as data lakes, centralized
   * data storage, data processing pipelines, and analytics. Amazon Web Services IoT FleetWise
   * supports at-least-once file delivery to S3. Your vehicle data is stored on multiple Amazon Web
   * Services IoT FleetWise servers for re
   */
  dataDestinationConfigs?: DataDestinationConfig[];
  /** The data partitions associated with the signals collected from the vehicle. */
  dataPartitions?: DataPartition[];
  /** A list of information about signals to fetch. */
  signalsToFetch?: SignalFetchInformation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCampaignRequestSchema: Schema<CreateCampaignRequest> = s.object<CreateCampaignRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    signalCatalogArn: s.string(),
    targetArn: s.string(),
    startTime: s.optional(s.dateTime()),
    expiryTime: s.optional(s.dateTime()),
    postTriggerCollectionDuration: s.optional(s.int()),
    diagnosticsMode: s.optional(s.lazy(() => diagnosticsModeSchema)),
    spoolingMode: s.optional(s.lazy(() => spoolingModeSchema)),
    compression: s.optional(s.lazy(() => compressionSchema)),
    priority: s.optional(s.int()),
    signalsToCollect: s.optional(s.array(s.lazy(() => signalInformationSchema))),
    collectionScheme: collectionSchemeSchema,
    dataExtraDimensions: s.optional(s.array(s.string())),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    dataDestinationConfigs: s.optional(s.array(s.lazy(() => dataDestinationConfigSchema))),
    dataPartitions: s.optional(s.array(s.lazy(() => dataPartitionSchema))),
    signalsToFetch: s.optional(s.array(s.lazy(() => signalFetchInformationSchema))),
  },
  { additionalProperties: s.json() },
);
