import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerThermalSupplyAccount {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accountId: {
      displayName: 'AccountId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    accountName: {
      displayName: 'AccountName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    activeStatus: {
      displayName: 'ActiveStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    intakeDate: {
      displayName: 'IntakeDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isCriticalInfrastructure: {
      displayName: 'IsCriticalInfrastructure';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    serviceClass: {
      displayName: 'ServiceClass';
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
   * Create a new thermal supply account for a customer, setting service class and critical-infrastructure designation.
   */
  export interface Params {
    readonly accountId: ActionParam.PrimitiveType<'string'>;

    readonly accountName: ActionParam.PrimitiveType<'string'>;

    readonly activeStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isCriticalInfrastructure: ActionParam.PrimitiveType<'boolean'>;

    readonly serviceClass: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new thermal supply account for a customer, setting service class and critical-infrastructure designation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerThermalSupplyAccount.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerThermalSupplyAccount.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new thermal supply account for a customer, setting service class and critical-infrastructure designation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} accountId
 * @param {ActionParam.PrimitiveType<"string">} accountName
 * @param {ActionParam.PrimitiveType<"boolean">} [activeStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [intakeDate]
 * @param {ActionParam.PrimitiveType<"boolean">} isCriticalInfrastructure
 * @param {ActionParam.PrimitiveType<"string">} serviceClass
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerThermalSupplyAccount extends ActionDefinition<registerThermalSupplyAccount.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerThermalSupplyAccount';
    description: 'Create a new thermal supply account for a customer, setting service class and critical-infrastructure designation.';
    displayName: 'Register Thermal Supply Account';
    modifiedEntities: {
      ThermalSupplyAccount: {
        created: true;
        modified: false;
      };
    };
    parameters: registerThermalSupplyAccount.ParamsDefinition;
    rid: 'ri.action.register-thermal-supply-account';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-thermal-supply-account';

    signatures: registerThermalSupplyAccount.Signatures;
  };
  apiName: 'registerThermalSupplyAccount';
  type: 'action';
  unsanitizedApiName: 'register-thermal-supply-account';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerThermalSupplyAccount: registerThermalSupplyAccount = {
  apiName: 'registerThermalSupplyAccount',
  type: 'action',
  unsanitizedApiName: 'register-thermal-supply-account',
  osdkMetadata: $osdkMetadata,
};
