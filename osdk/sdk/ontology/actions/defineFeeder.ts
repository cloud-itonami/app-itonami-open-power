import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace defineFeeder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    feederType: {
      displayName: 'FeederType';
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
    lastInspectionDate: {
      displayName: 'LastInspectionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lengthKm: {
      displayName: 'LengthKm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    maxLoadAmps: {
      displayName: 'MaxLoadAmps';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    name: {
      displayName: 'Name';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Create and register a new distribution feeder linked to a parent substation, validating voltage and capacity parameters.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly feederType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastInspectionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lengthKm: ActionParam.PrimitiveType<'double'>;

    readonly maxLoadAmps?: ActionParam.PrimitiveType<'double'> | null;

    readonly name: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create and register a new distribution feeder linked to a parent substation, validating voltage and capacity parameters.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: defineFeeder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<defineFeeder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create and register a new distribution feeder linked to a parent substation, validating voltage and capacity parameters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} feederType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspectionDate]
 * @param {ActionParam.PrimitiveType<"double">} lengthKm
 * @param {ActionParam.PrimitiveType<"double">} [maxLoadAmps]
 * @param {ActionParam.PrimitiveType<"string">} name
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface defineFeeder extends ActionDefinition<defineFeeder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'defineFeeder';
    description: 'Create and register a new distribution feeder linked to a parent substation, validating voltage and capacity parameters.';
    displayName: 'Define Feeder';
    modifiedEntities: {
      Feeder: {
        created: true;
        modified: false;
      };
    };
    parameters: defineFeeder.ParamsDefinition;
    rid: 'ri.action.define-feeder';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'define-feeder';

    signatures: defineFeeder.Signatures;
  };
  apiName: 'defineFeeder';
  type: 'action';
  unsanitizedApiName: 'define-feeder';
  osdkMetadata: typeof $osdkMetadata;
}

export const defineFeeder: defineFeeder = {
  apiName: 'defineFeeder',
  type: 'action',
  unsanitizedApiName: 'define-feeder',
  osdkMetadata: $osdkMetadata,
};
