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
    capacityKva: {
      displayName: 'CapacityKva';
      multiplicity: false;
      nullable: false;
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
    isFaulty: {
      displayName: 'IsFaulty';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastMaintenanceDate: {
      displayName: 'LastMaintenanceDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    oilTemperatureCelsius: {
      displayName: 'OilTemperatureCelsius';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    transformerCode: {
      displayName: 'TransformerCode';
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
  };

  /**
   * Updates the maintenance date on a distribution transformer and flags maintenance status.
   */
  export interface Params {
    readonly capacityKva: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFaulty?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastMaintenanceDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly oilTemperatureCelsius: ActionParam.PrimitiveType<'double'>;

    readonly transformerCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the maintenance date on a distribution transformer and flags maintenance status.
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
 * Updates the maintenance date on a distribution transformer and flags maintenance status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} capacityKva
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFaulty]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastMaintenanceDate]
 * @param {ActionParam.PrimitiveType<"double">} oilTemperatureCelsius
 * @param {ActionParam.PrimitiveType<"string">} transformerCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleTransformerMaintenance extends ActionDefinition<scheduleTransformerMaintenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleTransformerMaintenance';
    description: 'Updates the maintenance date on a distribution transformer and flags maintenance status.';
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
