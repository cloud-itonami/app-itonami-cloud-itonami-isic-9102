import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeItemDeaccession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    boardApprovalDate: {
      displayName: 'BoardApprovalDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deaccessionDate: {
      displayName: 'DeaccessionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disposalMethod: {
      displayName: 'DisposalMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    proceedsAmount: {
      displayName: 'ProceedsAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Executes the final deaccession step after board approval, updating the item's deaccessioned flag and recording disposal outcome.
   */
  export interface Params {
    readonly boardApprovalDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deaccessionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly disposalMethod: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly finalizationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly proceedsAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes the final deaccession step after board approval, updating the item's deaccessioned flag and recording disposal outcome.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeItemDeaccession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeItemDeaccession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes the final deaccession step after board approval, updating the item's deaccessioned flag and recording disposal outcome.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [boardApprovalDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} deaccessionDate
 * @param {ActionParam.PrimitiveType<"string">} disposalMethod
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [finalizationStatus]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} proceedsAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeItemDeaccession extends ActionDefinition<finalizeItemDeaccession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeItemDeaccession';
    description: "Executes the final deaccession step after board approval, updating the item's deaccessioned flag and recording disposal outcome.";
    displayName: 'Finalize Item Deaccession';
    modifiedEntities: {
      DeaccessionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeItemDeaccession.ParamsDefinition;
    rid: 'ri.action.finalize-item-deaccession';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-item-deaccession';

    signatures: finalizeItemDeaccession.Signatures;
  };
  apiName: 'finalizeItemDeaccession';
  type: 'action';
  unsanitizedApiName: 'finalize-item-deaccession';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeItemDeaccession: finalizeItemDeaccession = {
  apiName: 'finalizeItemDeaccession',
  type: 'action',
  unsanitizedApiName: 'finalize-item-deaccession',
  osdkMetadata: $osdkMetadata,
};
