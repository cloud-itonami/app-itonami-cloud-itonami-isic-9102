import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitJurisdictionReview {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentDate: {
      displayName: 'AssessmentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    complianceStatus: {
      displayName: 'ComplianceStatus';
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
    jurisdictionScope: {
      displayName: 'JurisdictionScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    regulatoryBody: {
      displayName: 'RegulatoryBody';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewerNotes: {
      displayName: 'ReviewerNotes';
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
   * Initiates a jurisdiction assessment for a collection item or heritage site, routing to the appropriate regulatory body for evaluation.
   */
  export interface Params {
    readonly assessmentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly complianceStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionScope: ActionParam.PrimitiveType<'string'>;

    readonly regulatoryBody: ActionParam.PrimitiveType<'string'>;

    readonly reviewerNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a jurisdiction assessment for a collection item or heritage site, routing to the appropriate regulatory body for evaluation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitJurisdictionReview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitJurisdictionReview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a jurisdiction assessment for a collection item or heritage site, routing to the appropriate regulatory body for evaluation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} assessmentDate
 * @param {ActionParam.PrimitiveType<"string">} [complianceStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionScope
 * @param {ActionParam.PrimitiveType<"string">} regulatoryBody
 * @param {ActionParam.PrimitiveType<"string">} [reviewerNotes]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitJurisdictionReview extends ActionDefinition<submitJurisdictionReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitJurisdictionReview';
    description: 'Initiates a jurisdiction assessment for a collection item or heritage site, routing to the appropriate regulatory body for evaluation.';
    displayName: 'Submit Jurisdiction Review';
    modifiedEntities: {
      JurisdictionAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: submitJurisdictionReview.ParamsDefinition;
    rid: 'ri.action.submit-jurisdiction-review';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-jurisdiction-review';

    signatures: submitJurisdictionReview.Signatures;
  };
  apiName: 'submitJurisdictionReview';
  type: 'action';
  unsanitizedApiName: 'submit-jurisdiction-review';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitJurisdictionReview: submitJurisdictionReview = {
  apiName: 'submitJurisdictionReview',
  type: 'action',
  unsanitizedApiName: 'submit-jurisdiction-review',
  osdkMetadata: $osdkMetadata,
};
