import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateThermalSuspension {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accountId: {
      displayName: 'AccountId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lifeSupportClearance: {
      displayName: 'LifeSupportClearance';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    reconnectionEligible: {
      displayName: 'ReconnectionEligible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    safetyGatePassed: {
      displayName: 'SafetyGatePassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    suspensionDate: {
      displayName: 'SuspensionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    suspensionId: {
      displayName: 'SuspensionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    suspensionReason: {
      displayName: 'SuspensionReason';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Initiate a suspension or disconnection of thermal supply, triggering hard safety gate evaluation.
   */
  export interface Params {
    readonly accountId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lifeSupportClearance: ActionParam.PrimitiveType<'boolean'>;

    readonly reconnectionEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly safetyGatePassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly suspensionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly suspensionId: ActionParam.PrimitiveType<'string'>;

    readonly suspensionReason: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate a suspension or disconnection of thermal supply, triggering hard safety gate evaluation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateThermalSuspension.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateThermalSuspension.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate a suspension or disconnection of thermal supply, triggering hard safety gate evaluation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [accountId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} lifeSupportClearance
 * @param {ActionParam.PrimitiveType<"boolean">} [reconnectionEligible]
 * @param {ActionParam.PrimitiveType<"boolean">} [safetyGatePassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} suspensionDate
 * @param {ActionParam.PrimitiveType<"string">} suspensionId
 * @param {ActionParam.PrimitiveType<"string">} suspensionReason
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateThermalSuspension extends ActionDefinition<initiateThermalSuspension.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateThermalSuspension';
    description: 'Initiate a suspension or disconnection of thermal supply, triggering hard safety gate evaluation.';
    displayName: 'Initiate Thermal Suspension';
    modifiedEntities: {
      ThermalSuspensionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateThermalSuspension.ParamsDefinition;
    rid: 'ri.action.initiate-thermal-suspension';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-thermal-suspension';

    signatures: initiateThermalSuspension.Signatures;
  };
  apiName: 'initiateThermalSuspension';
  type: 'action';
  unsanitizedApiName: 'initiate-thermal-suspension';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateThermalSuspension: initiateThermalSuspension = {
  apiName: 'initiateThermalSuspension',
  type: 'action',
  unsanitizedApiName: 'initiate-thermal-suspension',
  osdkMetadata: $osdkMetadata,
};
