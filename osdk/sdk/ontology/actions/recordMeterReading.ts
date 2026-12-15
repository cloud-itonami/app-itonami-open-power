import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordMeterReading {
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
    isEstimated: {
      displayName: 'IsEstimated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    kwhConsumed: {
      displayName: 'KwhConsumed';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    meterSerial: {
      displayName: 'MeterSerial';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    readingQuality: {
      displayName: 'ReadingQuality';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    readingTimestamp: {
      displayName: 'ReadingTimestamp';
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
  };

  /**
   * Logs a new meter reading against a feeder and validates the reading quality classification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEstimated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly kwhConsumed: ActionParam.PrimitiveType<'double'>;

    readonly meterSerial: ActionParam.PrimitiveType<'string'>;

    readonly readingQuality?: ActionParam.PrimitiveType<'string'> | null;

    readonly readingTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a new meter reading against a feeder and validates the reading quality classification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordMeterReading.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordMeterReading.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a new meter reading against a feeder and validates the reading quality classification.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isEstimated]
 * @param {ActionParam.PrimitiveType<"double">} kwhConsumed
 * @param {ActionParam.PrimitiveType<"string">} meterSerial
 * @param {ActionParam.PrimitiveType<"string">} [readingQuality]
 * @param {ActionParam.PrimitiveType<"timestamp">} readingTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordMeterReading extends ActionDefinition<recordMeterReading.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordMeterReading';
    description: 'Logs a new meter reading against a feeder and validates the reading quality classification.';
    displayName: 'Record Meter Reading';
    modifiedEntities: {
      MeterReading: {
        created: true;
        modified: false;
      };
    };
    parameters: recordMeterReading.ParamsDefinition;
    rid: 'ri.action.record-meter-reading';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-meter-reading';

    signatures: recordMeterReading.Signatures;
  };
  apiName: 'recordMeterReading';
  type: 'action';
  unsanitizedApiName: 'record-meter-reading';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordMeterReading: recordMeterReading = {
  apiName: 'recordMeterReading',
  type: 'action',
  unsanitizedApiName: 'record-meter-reading',
  osdkMetadata: $osdkMetadata,
};
