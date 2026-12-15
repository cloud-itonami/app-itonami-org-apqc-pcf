import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveVendorMapping {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: true;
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
    isApproved: {
      displayName: 'IsApproved';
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
    vendorCode: {
      displayName: 'VendorCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vendorProcessCode: {
      displayName: 'VendorProcessCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vendorProcessName: {
      displayName: 'VendorProcessName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Mark a vendor-to-APQC process mapping as reviewed and approved for inclusion.
   */
  export interface Params {
    readonly confidenceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vendorCode: ActionParam.PrimitiveType<'string'>;

    readonly vendorProcessCode: ActionParam.PrimitiveType<'string'>;

    readonly vendorProcessName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a vendor-to-APQC process mapping as reviewed and approved for inclusion.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveVendorMapping.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveVendorMapping.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a vendor-to-APQC process mapping as reviewed and approved for inclusion.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [confidenceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vendorCode
 * @param {ActionParam.PrimitiveType<"string">} vendorProcessCode
 * @param {ActionParam.PrimitiveType<"string">} vendorProcessName
 */
export interface approveVendorMapping extends ActionDefinition<approveVendorMapping.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveVendorMapping';
    description: 'Mark a vendor-to-APQC process mapping as reviewed and approved for inclusion.';
    displayName: 'Approve Vendor Mapping';
    modifiedEntities: {
      VendorMapping: {
        created: true;
        modified: false;
      };
    };
    parameters: approveVendorMapping.ParamsDefinition;
    rid: 'ri.action.approve-vendor-mapping';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-vendor-mapping';

    signatures: approveVendorMapping.Signatures;
  };
  apiName: 'approveVendorMapping';
  type: 'action';
  unsanitizedApiName: 'approve-vendor-mapping';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveVendorMapping: approveVendorMapping = {
  apiName: 'approveVendorMapping',
  type: 'action',
  unsanitizedApiName: 'approve-vendor-mapping',
  osdkMetadata: $osdkMetadata,
};
