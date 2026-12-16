import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleTransformerMaintenance {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isDecommissioned: {
      displayName: 'IsDecommissioned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    name: {
      displayName: 'Name';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    oilTemperatureCelsius: {
      displayName: 'OilTemperatureCelsius';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    primaryVoltageKv: {
      displayName: 'PrimaryVoltageKv';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ratedCapacityKva: {
      displayName: 'RatedCapacityKva';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    secondaryVoltageV: {
      displayName: 'SecondaryVoltageV';
      multiplicity: false;
      nullable: true;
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
   * Schedule preventive maintenance for a distribution transformer based on oil temperature and load history.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDecommissioned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly name: ActionParam.PrimitiveType<'string'>;

    readonly oilTemperatureCelsius?: ActionParam.PrimitiveType<'double'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly primaryVoltageKv: ActionParam.PrimitiveType<'double'>;

    readonly ratedCapacityKva: ActionParam.PrimitiveType<'double'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly secondaryVoltageV?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Schedule preventive maintenance for a distribution transformer based on oil temperature and load history.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleTransformerMaintenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleTransformerMaintenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Schedule preventive maintenance for a distribution transformer based on oil temperature and load history.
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
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDecommissioned]
 * @param {ActionParam.PrimitiveType<"string">} name
 * @param {ActionParam.PrimitiveType<"double">} [oilTemperatureCelsius]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} primaryVoltageKv
 * @param {ActionParam.PrimitiveType<"double">} ratedCapacityKva
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [secondaryVoltageV]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleTransformerMaintenance extends ActionDefinition<scheduleTransformerMaintenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleTransformerMaintenance';
    description: 'Schedule preventive maintenance for a distribution transformer based on oil temperature and load history.';
    displayName: 'Schedule Transformer Maintenance';
    modifiedEntities: {
      DistributionTransformer: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleTransformerMaintenance.ParamsDefinition;
    rid: 'ri.action.schedule-transformer-maintenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-transformer-maintenance';

    signatures: scheduleTransformerMaintenance.Signatures;
  };
  apiName: 'scheduleTransformerMaintenance';
  type: 'action';
  unsanitizedApiName: 'schedule-transformer-maintenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleTransformerMaintenance: scheduleTransformerMaintenance = {
  apiName: 'scheduleTransformerMaintenance',
  type: 'action',
  unsanitizedApiName: 'schedule-transformer-maintenance',
  osdkMetadata: $osdkMetadata,
};
