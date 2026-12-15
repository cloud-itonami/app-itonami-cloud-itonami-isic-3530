import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ThermalProvisioningOrder } from './ThermalProvisioningOrder.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ThermalTelemetryReading {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'flowRateM3PerHour'
    | 'governanceStatus'
    | 'orderId'
    | 'pressureBar'
    | 'readingId'
    | 'readingTimestamp'
    | 'sensorId'
    | 'temperatureCelsius'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly provisioningOrder: $SingleLinkAccessor<ThermalProvisioningOrder>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FlowRateM3PerHour'
     */
    readonly flowRateM3PerHour: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrderId'
     */
    readonly orderId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PressureBar'
     */
    readonly pressureBar: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReadingId'
     */
    readonly readingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ReadingTimestamp'
     */
    readonly readingTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SensorId'
     */
    readonly sensorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TemperatureCelsius'
     */
    readonly temperatureCelsius: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ThermalTelemetryReading, ThermalTelemetryReading.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ThermalTelemetryReading.Props = keyof ThermalTelemetryReading.Props,
  > = $Osdk.Instance<ThermalTelemetryReading, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ThermalTelemetryReading.Props = keyof ThermalTelemetryReading.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ThermalTelemetryReading extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ThermalTelemetryReading';
  primaryKeyApiName: 'readingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ThermalTelemetryReading.ObjectSet;
    props: ThermalTelemetryReading.Props;
    linksType: ThermalTelemetryReading.Links;
    strictProps: ThermalTelemetryReading.StrictProps;
    requiredProps: 'readingId';
    apiName: 'ThermalTelemetryReading';
    description: 'A telemetry data point recording temperature, pressure, flow rate, or heat-recovery metrics from the distribution network.';
    displayName: 'Thermal Telemetry Reading';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      provisioningOrder: $ObjectMetadata.Link<ThermalProvisioningOrder, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'readingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FlowRateM3PerHour'
       */
      flowRateM3PerHour: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrderId'
       */
      orderId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PressureBar'
       */
      pressureBar: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReadingId'
       */
      readingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReadingTimestamp'
       */
      readingTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SensorId'
       */
      sensorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TemperatureCelsius'
       */
      temperatureCelsius: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ThermalTelemetryReading';
    status: 'ACTIVE';
    titleProperty: 'readingId';
    type: 'object';
    visibility: undefined;
  };
}

export const ThermalTelemetryReading = {
  type: 'object',
  apiName: 'ThermalTelemetryReading',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'readingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ThermalTelemetryReading',
  },
} satisfies ThermalTelemetryReading & { internalDoNotUseMetadata: { rid: string } } as ThermalTelemetryReading;
