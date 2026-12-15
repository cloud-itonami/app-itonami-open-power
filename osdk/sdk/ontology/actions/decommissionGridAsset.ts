import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace decommissionGridAsset {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetTag: {
      displayName: 'AssetTag';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    conditionScore: {
      displayName: 'ConditionScore';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decommissionDate: {
      displayName: 'DecommissionDate';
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
    installDate: {
      displayName: 'InstallDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isInService: {
      displayName: 'IsInService';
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
  };

  /**
   * Marks a grid asset as decommissioned and records the decommission date.
   */
  export interface Params {
    readonly assetTag: ActionParam.PrimitiveType<'string'>;

    readonly conditionScore?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decommissionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly installDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly isInService?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a grid asset as decommissioned and records the decommission date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: decommissionGridAsset.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<decommissionGridAsset.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a grid asset as decommissioned and records the decommission date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetTag
 * @param {ActionParam.PrimitiveType<"integer">} [conditionScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} decommissionDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} installDate
 * @param {ActionParam.PrimitiveType<"boolean">} [isInService]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface decommissionGridAsset extends ActionDefinition<decommissionGridAsset.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'decommissionGridAsset';
    description: 'Marks a grid asset as decommissioned and records the decommission date.';
    displayName: 'Decommission Grid Asset';
    modifiedEntities: {
      GridAsset: {
        created: true;
        modified: false;
      };
    };
    parameters: decommissionGridAsset.ParamsDefinition;
    rid: 'ri.action.decommission-grid-asset';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'decommission-grid-asset';

    signatures: decommissionGridAsset.Signatures;
  };
  apiName: 'decommissionGridAsset';
  type: 'action';
  unsanitizedApiName: 'decommission-grid-asset';
  osdkMetadata: typeof $osdkMetadata;
}

export const decommissionGridAsset: decommissionGridAsset = {
  apiName: 'decommissionGridAsset',
  type: 'action',
  unsanitizedApiName: 'decommission-grid-asset',
  osdkMetadata: $osdkMetadata,
};
