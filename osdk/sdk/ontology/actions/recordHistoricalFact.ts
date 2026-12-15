import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordHistoricalFact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    constitutionId: {
      displayName: 'ConstitutionId';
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
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    eventYear: {
      displayName: 'EventYear';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    factDescription: {
      displayName: 'FactDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    factId: {
      displayName: 'FactId';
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
    isCorroborated: {
      displayName: 'IsCorroborated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    provenanceLabel: {
      displayName: 'ProvenanceLabel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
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
   * Adds a new historical fact entry with source URL and provenance quality label to the constitution record.
   */
  export interface Params {
    readonly constitutionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly eventYear: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly factDescription: ActionParam.PrimitiveType<'string'>;

    readonly factId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCorroborated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly provenanceLabel?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a new historical fact entry with source URL and provenance quality label to the constitution record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordHistoricalFact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordHistoricalFact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds a new historical fact entry with source URL and provenance quality label to the constitution record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [constitutionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"integer">} eventYear
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} factDescription
 * @param {ActionParam.PrimitiveType<"string">} factId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCorroborated]
 * @param {ActionParam.PrimitiveType<"string">} [provenanceLabel]
 * @param {ActionParam.PrimitiveType<"string">} sourceUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordHistoricalFact extends ActionDefinition<recordHistoricalFact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordHistoricalFact';
    description: 'Adds a new historical fact entry with source URL and provenance quality label to the constitution record.';
    displayName: 'Record Historical Fact';
    modifiedEntities: {
      HistoricalFact: {
        created: true;
        modified: false;
      };
    };
    parameters: recordHistoricalFact.ParamsDefinition;
    rid: 'ri.action.record-historical-fact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-historical-fact';

    signatures: recordHistoricalFact.Signatures;
  };
  apiName: 'recordHistoricalFact';
  type: 'action';
  unsanitizedApiName: 'record-historical-fact';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordHistoricalFact: recordHistoricalFact = {
  apiName: 'recordHistoricalFact',
  type: 'action',
  unsanitizedApiName: 'record-historical-fact',
  osdkMetadata: $osdkMetadata,
};
