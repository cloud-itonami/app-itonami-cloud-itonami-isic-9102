import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace screenIncidentReport {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    incidentDate: {
      displayName: 'IncidentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    incidentType: {
      displayName: 'IncidentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    screeningOfficer: {
      displayName: 'ScreeningOfficer';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    screeningStatus: {
      displayName: 'ScreeningStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Logs a new incident against a collection item or site and triggers the screening workflow with severity classification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incidentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly incidentType: ActionParam.PrimitiveType<'string'>;

    readonly screeningOfficer?: ActionParam.PrimitiveType<'string'> | null;

    readonly screeningStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a new incident against a collection item or site and triggers the screening workflow with severity classification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: screenIncidentReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<screenIncidentReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a new incident against a collection item or site and triggers the screening workflow with severity classification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} incidentDate
 * @param {ActionParam.PrimitiveType<"string">} incidentType
 * @param {ActionParam.PrimitiveType<"string">} [screeningOfficer]
 * @param {ActionParam.PrimitiveType<"string">} [screeningStatus]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface screenIncidentReport extends ActionDefinition<screenIncidentReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'screenIncidentReport';
    description: 'Logs a new incident against a collection item or site and triggers the screening workflow with severity classification.';
    displayName: 'Screen Incident Report';
    modifiedEntities: {
      IncidentScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: screenIncidentReport.ParamsDefinition;
    rid: 'ri.action.screen-incident-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'screen-incident-report';

    signatures: screenIncidentReport.Signatures;
  };
  apiName: 'screenIncidentReport';
  type: 'action';
  unsanitizedApiName: 'screen-incident-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const screenIncidentReport: screenIncidentReport = {
  apiName: 'screenIncidentReport',
  type: 'action',
  unsanitizedApiName: 'screen-incident-report',
  osdkMetadata: $osdkMetadata,
};
