import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SignalInformation = {
  /** The name of the signal. */
  name: string;
  /** The maximum number of samples to collect. */
  maxSampleCount?: number;
  /**
   * The minimum duration of time (in milliseconds) between two triggering events to collect data.
   * If a signal changes often, you might want to collect data at a slower rate.
   */
  minimumSamplingIntervalMs?: number;
  /**
   * The ID of the data partition this signal is associated with. The ID must match one of the IDs
   * provided in dataPartitions. This is accomplished either by specifying a particular data
   * partition ID or by using default for an established default partition. You can establish a
   * default partition in the DataPartition data type. If you upload a signal as a condition for a
   * campaign's data partition, the same signal must be included in signalsToCollect. Access to
   * certain Amazon Web Services IoT FleetWise features is currently gated. For more information,
   * see Amazon Web Services Region and feature availa
   */
  dataPartitionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const signalInformationSchema: Schema<SignalInformation> = s.object<SignalInformation>(
  {
    name: s.string(),
    maxSampleCount: s.optional(s.int()),
    minimumSamplingIntervalMs: s.optional(s.int()),
    dataPartitionId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
