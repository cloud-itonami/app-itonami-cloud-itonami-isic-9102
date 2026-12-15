import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateHeritageSiteStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    designationYear: {
      displayName: 'DesignationYear';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    locationCoordinates: {
      displayName: 'LocationCoordinates';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operatingStatus: {
      displayName: 'OperatingStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    siteName: {
      displayName: 'SiteName';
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
    visitorCapacity: {
      displayName: 'VisitorCapacity';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Changes the operational status of a heritage site, such as opening for public access or closing for restoration.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly designationYear: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly locationCoordinates: ActionParam.PrimitiveType<'string'>;

    readonly operatingStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly siteName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly visitorCapacity?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Changes the operational status of a heritage site, such as opening for public access or closing for restoration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateHeritageSiteStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateHeritageSiteStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Changes the operational status of a heritage site, such as opening for public access or closing for restoration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} designationYear
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} locationCoordinates
 * @param {ActionParam.PrimitiveType<"string">} [operatingStatus]
 * @param {ActionParam.PrimitiveType<"string">} siteName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [visitorCapacity]
 */
export interface updateHeritageSiteStatus extends ActionDefinition<updateHeritageSiteStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateHeritageSiteStatus';
    description: 'Changes the operational status of a heritage site, such as opening for public access or closing for restoration.';
    displayName: 'Update Heritage Site Status';
    modifiedEntities: {
      HeritageSite: {
        created: true;
        modified: false;
      };
    };
    parameters: updateHeritageSiteStatus.ParamsDefinition;
    rid: 'ri.action.update-heritage-site-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-heritage-site-status';

    signatures: updateHeritageSiteStatus.Signatures;
  };
  apiName: 'updateHeritageSiteStatus';
  type: 'action';
  unsanitizedApiName: 'update-heritage-site-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateHeritageSiteStatus: updateHeritageSiteStatus = {
  apiName: 'updateHeritageSiteStatus',
  type: 'action',
  unsanitizedApiName: 'update-heritage-site-status',
  osdkMetadata: $osdkMetadata,
};
