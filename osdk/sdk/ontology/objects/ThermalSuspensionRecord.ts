import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ThermalSupplyAccount } from './ThermalSupplyAccount.js';
import type { SafetyGateEvaluation } from './SafetyGateEvaluation.js';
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

export namespace ThermalSuspensionRecord {
  export type PropertyKeys =
    | 'accountId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lifeSupportClearance'
    | 'reconnectionEligible'
    | 'safetyGatePassed'
    | 'suspensionDate'
    | 'suspensionId'
    | 'suspensionReason'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly account: $SingleLinkAccessor<ThermalSupplyAccount>;
    readonly safetyEvaluations: SafetyGateEvaluation.ObjectSet;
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
     *   display name: 'LifeSupportClearance'
     */
    readonly lifeSupportClearance: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReconnectionEligible'
     */
    readonly reconnectionEligible: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SafetyGatePassed'
     */
    readonly safetyGatePassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SuspensionDate'
     */
    readonly suspensionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SuspensionId'
     */
    readonly suspensionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SuspensionReason'
     */
    readonly suspensionReason: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ThermalSuspensionRecord, ThermalSuspensionRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ThermalSuspensionRecord.Props = keyof ThermalSuspensionRecord.Props,
  > = $Osdk.Instance<ThermalSuspensionRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ThermalSuspensionRecord.Props = keyof ThermalSuspensionRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ThermalSuspensionRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ThermalSuspensionRecord';
  primaryKeyApiName: 'suspensionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ThermalSuspensionRecord.ObjectSet;
    props: ThermalSuspensionRecord.Props;
    linksType: ThermalSuspensionRecord.Links;
    strictProps: ThermalSuspensionRecord.StrictProps;
    requiredProps: 'suspensionId';
    apiName: 'ThermalSuspensionRecord';
    description: 'A record of thermal supply suspension or disconnection, including safety gate evaluation and life-support clearance checks.';
    displayName: 'Thermal Suspension Record';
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
      safetyEvaluations: $ObjectMetadata.Link<SafetyGateEvaluation, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'suspensionId';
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
       *   display name: 'LifeSupportClearance'
       */
      lifeSupportClearance: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReconnectionEligible'
       */
      reconnectionEligible: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SafetyGatePassed'
       */
      safetyGatePassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SuspensionDate'
       */
      suspensionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SuspensionId'
       */
      suspensionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SuspensionReason'
       */
      suspensionReason: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ThermalSuspensionRecord';
    status: 'ACTIVE';
    titleProperty: 'suspensionId';
    type: 'object';
    visibility: undefined;
  };
}

export const ThermalSuspensionRecord = {
  type: 'object',
  apiName: 'ThermalSuspensionRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'suspensionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ThermalSuspensionRecord',
  },
} satisfies ThermalSuspensionRecord & { internalDoNotUseMetadata: { rid: string } } as ThermalSuspensionRecord;
