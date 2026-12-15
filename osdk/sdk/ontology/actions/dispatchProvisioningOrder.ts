import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchProvisioningOrder {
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
    dispatched: {
      displayName: 'Dispatched';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    orderId: {
      displayName: 'OrderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    provisioningDate: {
      displayName: 'ProvisioningDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    requestedPressureBar: {
      displayName: 'RequestedPressureBar';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    requestedVolumeM3: {
      displayName: 'RequestedVolumeM3';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    safetyReviewRequired: {
      displayName: 'SafetyReviewRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Dispatch a thermal provisioning order to the distribution network after safety review clearance.
   */
  export interface Params {
    readonly accountId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatched?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly orderId: ActionParam.PrimitiveType<'string'>;

    readonly provisioningDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly requestedPressureBar: ActionParam.PrimitiveType<'double'>;

    readonly requestedVolumeM3: ActionParam.PrimitiveType<'double'>;

    readonly safetyReviewRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatch a thermal provisioning order to the distribution network after safety review clearance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchProvisioningOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchProvisioningOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Dispatch a thermal provisioning order to the distribution network after safety review clearance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [accountId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [dispatched]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} orderId
 * @param {ActionParam.PrimitiveType<"timestamp">} provisioningDate
 * @param {ActionParam.PrimitiveType<"double">} requestedPressureBar
 * @param {ActionParam.PrimitiveType<"double">} requestedVolumeM3
 * @param {ActionParam.PrimitiveType<"boolean">} [safetyReviewRequired]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchProvisioningOrder extends ActionDefinition<dispatchProvisioningOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchProvisioningOrder';
    description: 'Dispatch a thermal provisioning order to the distribution network after safety review clearance.';
    displayName: 'Dispatch Provisioning Order';
    modifiedEntities: {
      ThermalProvisioningOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchProvisioningOrder.ParamsDefinition;
    rid: 'ri.action.dispatch-provisioning-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-provisioning-order';

    signatures: dispatchProvisioningOrder.Signatures;
  };
  apiName: 'dispatchProvisioningOrder';
  type: 'action';
  unsanitizedApiName: 'dispatch-provisioning-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchProvisioningOrder: dispatchProvisioningOrder = {
  apiName: 'dispatchProvisioningOrder',
  type: 'action',
  unsanitizedApiName: 'dispatch-provisioning-order',
  osdkMetadata: $osdkMetadata,
};
