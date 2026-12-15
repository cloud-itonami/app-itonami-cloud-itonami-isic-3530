import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ThermalSupplyAccount } from './ThermalSupplyAccount.js';
import type { ThermalTelemetryReading } from './ThermalTelemetryReading.js';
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

export namespace ThermalProvisioningOrder {
  export type PropertyKeys =
    | 'accountId'
    | 'createdAt'
    | 'dispatched'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'orderId'
    | 'provisioningDate'
    | 'requestedPressureBar'
    | 'requestedVolumeM3'
    | 'safetyReviewRequired'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly account: $SingleLinkAccessor<ThermalSupplyAccount>;
    readonly telemetryReadings: ThermalTelemetryReading.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AccountId'
     */
    readonly accountId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Dispatched'
     */
    readonly dispatched: $PropType['boolean'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrderId'
     */
    readonly orderId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProvisioningDate'
     */
    readonly provisioningDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestedPressureBar'
     */
    readonly requestedPressureBar: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestedVolumeM3'
     */
    readonly requestedVolumeM3: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SafetyReviewRequired'
     */
    readonly safetyReviewRequired: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ThermalProvisioningOrder, ThermalProvisioningOrder.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ThermalProvisioningOrder.Props = keyof ThermalProvisioningOrder.Props,
  > = $Osdk.Instance<ThermalProvisioningOrder, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ThermalProvisioningOrder.Props = keyof ThermalProvisioningOrder.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ThermalProvisioningOrder extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ThermalProvisioningOrder';
  primaryKeyApiName: 'orderId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ThermalProvisioningOrder.ObjectSet;
    props: ThermalProvisioningOrder.Props;
    linksType: ThermalProvisioningOrder.Links;
    strictProps: ThermalProvisioningOrder.StrictProps;
    requiredProps: 'orderId';
    apiName: 'ThermalProvisioningOrder';
    description: 'An order to provision steam or chilled-water supply to a thermal supply account, including volume, pressure, and duration parameters.';
    displayName: 'Thermal Provisioning Order';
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
      account: $ObjectMetadata.Link<ThermalSupplyAccount, false>;
      telemetryReadings: $ObjectMetadata.Link<ThermalTelemetryReading, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'orderId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AccountId'
       */
      accountId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Dispatched'
       */
      dispatched: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrderId'
       */
      orderId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProvisioningDate'
       */
      provisioningDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestedPressureBar'
       */
      requestedPressureBar: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestedVolumeM3'
       */
      requestedVolumeM3: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SafetyReviewRequired'
       */
      safetyReviewRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.ThermalProvisioningOrder';
    status: 'ACTIVE';
    titleProperty: 'orderId';
    type: 'object';
    visibility: undefined;
  };
}

export const ThermalProvisioningOrder = {
  type: 'object',
  apiName: 'ThermalProvisioningOrder',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'orderId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ThermalProvisioningOrder',
  },
} satisfies ThermalProvisioningOrder & { internalDoNotUseMetadata: { rid: string } } as ThermalProvisioningOrder;
