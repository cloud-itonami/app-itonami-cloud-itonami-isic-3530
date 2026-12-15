import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateSafetyGate {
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
    evaluationId: {
      displayName: 'EvaluationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    evaluationResult: {
      displayName: 'EvaluationResult';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    evaluationTimestamp: {
      displayName: 'EvaluationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    evaluatorId: {
      displayName: 'EvaluatorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateType: {
      displayName: 'GateType';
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
    overrideAuthorized: {
      displayName: 'OverrideAuthorized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    suspensionId: {
      displayName: 'SuspensionId';
      multiplicity: false;
      nullable: true;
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
   * Perform or record a hard safety gate evaluation for life-support or critical-infrastructure clearance.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evaluationId: ActionParam.PrimitiveType<'string'>;

    readonly evaluationResult: ActionParam.PrimitiveType<'boolean'>;

    readonly evaluationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly evaluatorId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly overrideAuthorized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly suspensionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Perform or record a hard safety gate evaluation for life-support or critical-infrastructure clearance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateSafetyGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateSafetyGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Perform or record a hard safety gate evaluation for life-support or critical-infrastructure clearance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} evaluationId
 * @param {ActionParam.PrimitiveType<"boolean">} evaluationResult
 * @param {ActionParam.PrimitiveType<"timestamp">} [evaluationTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} evaluatorId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [overrideAuthorized]
 * @param {ActionParam.PrimitiveType<"string">} [suspensionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateSafetyGate extends ActionDefinition<evaluateSafetyGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateSafetyGate';
    description: 'Perform or record a hard safety gate evaluation for life-support or critical-infrastructure clearance.';
    displayName: 'Evaluate Safety Gate';
    modifiedEntities: {
      SafetyGateEvaluation: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateSafetyGate.ParamsDefinition;
    rid: 'ri.action.evaluate-safety-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-safety-gate';

    signatures: evaluateSafetyGate.Signatures;
  };
  apiName: 'evaluateSafetyGate';
  type: 'action';
  unsanitizedApiName: 'evaluate-safety-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateSafetyGate: evaluateSafetyGate = {
  apiName: 'evaluateSafetyGate',
  type: 'action',
  unsanitizedApiName: 'evaluate-safety-gate',
  osdkMetadata: $osdkMetadata,
};
