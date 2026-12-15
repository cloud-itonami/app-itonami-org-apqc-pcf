import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace cutCatalogVersion {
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
    entryCount: {
      displayName: 'EntryCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isCurrent: {
      displayName: 'IsCurrent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    layerCoverage: {
      displayName: 'LayerCoverage';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    releasedAt: {
      displayName: 'ReleasedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    versionLabel: {
      displayName: 'VersionLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Snapshot the current state of all active PCF categories into a new immutable catalog version.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entryCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCurrent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly layerCoverage: ActionParam.PrimitiveType<'integer'>;

    readonly releasedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly versionLabel: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Snapshot the current state of all active PCF categories into a new immutable catalog version.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: cutCatalogVersion.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<cutCatalogVersion.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Snapshot the current state of all active PCF categories into a new immutable catalog version.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} [entryCount]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCurrent]
 * @param {ActionParam.PrimitiveType<"integer">} layerCoverage
 * @param {ActionParam.PrimitiveType<"timestamp">} releasedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} versionLabel
 */
export interface cutCatalogVersion extends ActionDefinition<cutCatalogVersion.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'cutCatalogVersion';
    description: 'Snapshot the current state of all active PCF categories into a new immutable catalog version.';
    displayName: 'Cut Catalog Version';
    modifiedEntities: {
      CatalogVersion: {
        created: true;
        modified: false;
      };
    };
    parameters: cutCatalogVersion.ParamsDefinition;
    rid: 'ri.action.cut-catalog-version';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'cut-catalog-version';

    signatures: cutCatalogVersion.Signatures;
  };
  apiName: 'cutCatalogVersion';
  type: 'action';
  unsanitizedApiName: 'cut-catalog-version';
  osdkMetadata: typeof $osdkMetadata;
}

export const cutCatalogVersion: cutCatalogVersion = {
  apiName: 'cutCatalogVersion',
  type: 'action',
  unsanitizedApiName: 'cut-catalog-version',
  osdkMetadata: $osdkMetadata,
};
