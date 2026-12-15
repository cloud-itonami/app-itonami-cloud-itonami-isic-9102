import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeItemLoan {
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
    entityId: {
      displayName: 'EntityId';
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
    finalizationStatus: {
      displayName: 'FinalizationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    insuranceCoverage: {
      displayName: 'InsuranceCoverage';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    loanEndDate: {
      displayName: 'LoanEndDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    loanStartDate: {
      displayName: 'LoanStartDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    receivingInstitution: {
      displayName: 'ReceivingInstitution';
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
   * Completes the loan finalization process by verifying item return condition, updating insurance status, and closing the agreement.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly finalizationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly insuranceCoverage?: ActionParam.PrimitiveType<'double'> | null;

    readonly loanEndDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly loanStartDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly receivingInstitution: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Completes the loan finalization process by verifying item return condition, updating insurance status, and closing the agreement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeItemLoan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeItemLoan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Completes the loan finalization process by verifying item return condition, updating insurance status, and closing the agreement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [finalizationStatus]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [insuranceCoverage]
 * @param {ActionParam.PrimitiveType<"timestamp">} loanEndDate
 * @param {ActionParam.PrimitiveType<"timestamp">} loanStartDate
 * @param {ActionParam.PrimitiveType<"string">} receivingInstitution
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeItemLoan extends ActionDefinition<finalizeItemLoan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeItemLoan';
    description: 'Completes the loan finalization process by verifying item return condition, updating insurance status, and closing the agreement.';
    displayName: 'Finalize Item Loan';
    modifiedEntities: {
      LoanAgreement: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeItemLoan.ParamsDefinition;
    rid: 'ri.action.finalize-item-loan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-item-loan';

    signatures: finalizeItemLoan.Signatures;
  };
  apiName: 'finalizeItemLoan';
  type: 'action';
  unsanitizedApiName: 'finalize-item-loan';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeItemLoan: finalizeItemLoan = {
  apiName: 'finalizeItemLoan',
  type: 'action',
  unsanitizedApiName: 'finalize-item-loan',
  osdkMetadata: $osdkMetadata,
};
