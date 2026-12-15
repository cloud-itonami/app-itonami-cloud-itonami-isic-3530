import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MeterVerificationRecord } from './MeterVerificationRecord.js';
import type { ThermalProvisioningOrder } from './ThermalProvisioningOrder.js';
import type { ThermalSuspensionRecord } from './ThermalSuspensionRecord.js';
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

export namespace ThermalSupplyAccount {
  export type PropertyKeys =
    | 'accountId'
    | 'accountName'
    | 'activeStatus'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'intakeDate'
    | 'isCriticalInfrastructure'
    | 'serviceClass'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly meterVerifications: MeterVerificationRecord.ObjectSet;
    readonly provisioningOrders: ThermalProvisioningOrder.ObjectSet;
    readonly suspensionRecords: ThermalSuspensionRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AccountId'
     */
    readonly accountId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AccountName'
     */
    readonly accountName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ActiveStatus'
     */
    readonly activeStatus: $PropType['boolean'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntakeDate'
     */
    readonly intakeDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCriticalInfrastructure'
     */
    readonly isCriticalInfrastructure: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServiceClass'
     */
    readonly serviceClass: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ThermalSupplyAccount, ThermalSupplyAccount.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ThermalSupplyAccount.Props = keyof ThermalSupplyAccount.Props,
  > = $Osdk.Instance<ThermalSupplyAccount, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ThermalSupplyAccount.Props = keyof ThermalSupplyAccount.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ThermalSupplyAccount extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ThermalSupplyAccount';
  primaryKeyApiName: 'accountId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ThermalSupplyAccount.ObjectSet;
    props: ThermalSupplyAccount.Props;
    linksType: ThermalSupplyAccount.Links;
    strictProps: ThermalSupplyAccount.StrictProps;
    requiredProps: 'accountId';
    apiName: 'ThermalSupplyAccount';
    description: 'A customer account for steam or chilled-water distribution service under ISIC 3530, tracking intake status, service class, and critical-infrastructure designation.';
    displayName: 'Thermal Supply Account';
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
      meterVerifications: $ObjectMetadata.Link<MeterVerificationRecord, true>;
      provisioningOrders: $ObjectMetadata.Link<ThermalProvisioningOrder, true>;
      suspensionRecords: $ObjectMetadata.Link<ThermalSuspensionRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'accountId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AccountId'
       */
      accountId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AccountName'
       */
      accountName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ActiveStatus'
       */
      activeStatus: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntakeDate'
       */
      intakeDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCriticalInfrastructure'
       */
      isCriticalInfrastructure: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServiceClass'
       */
      serviceClass: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ThermalSupplyAccount';
    status: 'ACTIVE';
    titleProperty: 'accountId';
    type: 'object';
    visibility: undefined;
  };
}

export const ThermalSupplyAccount = {
  type: 'object',
  apiName: 'ThermalSupplyAccount',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'accountId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ThermalSupplyAccount',
  },
} satisfies ThermalSupplyAccount & { internalDoNotUseMetadata: { rid: string } } as ThermalSupplyAccount;
