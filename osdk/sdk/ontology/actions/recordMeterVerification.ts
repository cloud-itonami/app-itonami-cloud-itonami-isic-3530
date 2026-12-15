import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordMeterVerification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accountId: {
      displayName: 'AccountId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    accuracyPercent: {
      displayName: 'AccuracyPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    meterSerial: {
      displayName: 'MeterSerial';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nextVerificationDue: {
      displayName: 'NextVerificationDue';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    passed: {
      displayName: 'Passed';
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
    verificationDate: {
      displayName: 'VerificationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    verificationId: {
      displayName: 'VerificationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Log a meter inspection and calibration result for a thermal supply point.
   */
  export interface Params {
    readonly accountId?: ActionParam.PrimitiveType<'string'> | null;

    readonly accuracyPercent: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly meterSerial: ActionParam.PrimitiveType<'string'>;

    readonly nextVerificationDue?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly passed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly verificationId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a meter inspection and calibration result for a thermal supply point.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordMeterVerification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordMeterVerification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a meter inspection and calibration result for a thermal supply point.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [accountId]
 * @param {ActionParam.PrimitiveType<"double">} accuracyPercent
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} meterSerial
 * @param {ActionParam.PrimitiveType<"timestamp">} [nextVerificationDue]
 * @param {ActionParam.PrimitiveType<"boolean">} [passed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verificationDate
 * @param {ActionParam.PrimitiveType<"string">} verificationId
 */
export interface recordMeterVerification extends ActionDefinition<recordMeterVerification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordMeterVerification';
    description: 'Log a meter inspection and calibration result for a thermal supply point.';
    displayName: 'Record Meter Verification';
    modifiedEntities: {
      MeterVerificationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordMeterVerification.ParamsDefinition;
    rid: 'ri.action.record-meter-verification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-meter-verification';

    signatures: recordMeterVerification.Signatures;
  };
  apiName: 'recordMeterVerification';
  type: 'action';
  unsanitizedApiName: 'record-meter-verification';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordMeterVerification: recordMeterVerification = {
  apiName: 'recordMeterVerification',
  type: 'action',
  unsanitizedApiName: 'record-meter-verification',
  osdkMetadata: $osdkMetadata,
};
