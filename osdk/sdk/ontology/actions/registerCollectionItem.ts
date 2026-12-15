import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCollectionItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acquisitionDate: {
      displayName: 'AcquisitionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    catalogNumber: {
      displayName: 'CatalogNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    conditionGrade: {
      displayName: 'ConditionGrade';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    estimatedValue: {
      displayName: 'EstimatedValue';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    itemTitle: {
      displayName: 'ItemTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    provenanceSummary: {
      displayName: 'ProvenanceSummary';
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
   * Creates a new collection item record with catalog number, provenance summary, and initial condition grade upon physical intake.
   */
  export interface Params {
    readonly acquisitionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly catalogNumber: ActionParam.PrimitiveType<'string'>;

    readonly conditionGrade?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedValue?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly itemTitle: ActionParam.PrimitiveType<'string'>;

    readonly provenanceSummary?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new collection item record with catalog number, provenance summary, and initial condition grade upon physical intake.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCollectionItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCollectionItem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new collection item record with catalog number, provenance summary, and initial condition grade upon physical intake.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} acquisitionDate
 * @param {ActionParam.PrimitiveType<"string">} catalogNumber
 * @param {ActionParam.PrimitiveType<"string">} [conditionGrade]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} [estimatedValue]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} itemTitle
 * @param {ActionParam.PrimitiveType<"string">} [provenanceSummary]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCollectionItem extends ActionDefinition<registerCollectionItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCollectionItem';
    description: 'Creates a new collection item record with catalog number, provenance summary, and initial condition grade upon physical intake.';
    displayName: 'Register Collection Item';
    modifiedEntities: {
      CollectionItem: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCollectionItem.ParamsDefinition;
    rid: 'ri.action.register-collection-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-collection-item';

    signatures: registerCollectionItem.Signatures;
  };
  apiName: 'registerCollectionItem';
  type: 'action';
  unsanitizedApiName: 'register-collection-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCollectionItem: registerCollectionItem = {
  apiName: 'registerCollectionItem',
  type: 'action',
  unsanitizedApiName: 'register-collection-item',
  osdkMetadata: $osdkMetadata,
};
