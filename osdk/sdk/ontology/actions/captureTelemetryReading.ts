import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace captureTelemetryReading {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flowRateM3PerHour: {
      displayName: 'FlowRateM3PerHour';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderId: {
      displayName: 'OrderId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pressureBar: {
      displayName: 'PressureBar';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    readingId: {
      displayName: 'ReadingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    readingTimestamp: {
      displayName: 'ReadingTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sensorId: {
      displayName: 'SensorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    temperatureCelsius: {
      displayName: 'TemperatureCelsius';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Ingest a new telemetry data point from the distribution network sensors.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flowRateM3PerHour?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly orderId?: ActionParam.PrimitiveType<'string'> | null;

    readonly pressureBar: ActionParam.PrimitiveType<'double'>;

    readonly readingId: ActionParam.PrimitiveType<'string'>;

    readonly readingTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sensorId: ActionParam.PrimitiveType<'string'>;

    readonly temperatureCelsius: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingest a new telemetry data point from the distribution network sensors.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: captureTelemetryReading.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<captureTelemetryReading.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingest a new telemetry data point from the distribution network sensors.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [flowRateM3PerHour]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [orderId]
 * @param {ActionParam.PrimitiveType<"double">} pressureBar
 * @param {ActionParam.PrimitiveType<"string">} readingId
 * @param {ActionParam.PrimitiveType<"timestamp">} [readingTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} sensorId
 * @param {ActionParam.PrimitiveType<"double">} temperatureCelsius
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface captureTelemetryReading extends ActionDefinition<captureTelemetryReading.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureTelemetryReading';
    description: 'Ingest a new telemetry data point from the distribution network sensors.';
    displayName: 'Capture Telemetry Reading';
    modifiedEntities: {
      ThermalTelemetryReading: {
        created: true;
        modified: false;
      };
    };
    parameters: captureTelemetryReading.ParamsDefinition;
    rid: 'ri.action.capture-telemetry-reading';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'capture-telemetry-reading';

    signatures: captureTelemetryReading.Signatures;
  };
  apiName: 'captureTelemetryReading';
  type: 'action';
  unsanitizedApiName: 'capture-telemetry-reading';
  osdkMetadata: typeof $osdkMetadata;
}

export const captureTelemetryReading: captureTelemetryReading = {
  apiName: 'captureTelemetryReading',
  type: 'action',
  unsanitizedApiName: 'capture-telemetry-reading',
  osdkMetadata: $osdkMetadata,
};
