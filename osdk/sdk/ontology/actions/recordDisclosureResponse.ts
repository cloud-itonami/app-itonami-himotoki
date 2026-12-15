import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordDisclosureResponse {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchId: {
      displayName: 'DispatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    documentCount: {
      displayName: 'DocumentCount';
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
    outcome: {
      displayName: 'Outcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    responseDeadlineMet: {
      displayName: 'ResponseDeadlineMet';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    responseId: {
      displayName: 'ResponseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    responseTimestamp: {
      displayName: 'ResponseTimestamp';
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
   * Logs a received response from a disclosure target, classifying the outcome and checking deadline compliance.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly documentCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly outcome: ActionParam.PrimitiveType<'string'>;

    readonly responseDeadlineMet?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly responseId: ActionParam.PrimitiveType<'string'>;

    readonly responseTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a received response from a disclosure target, classifying the outcome and checking deadline compliance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordDisclosureResponse.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordDisclosureResponse.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a received response from a disclosure target, classifying the outcome and checking deadline compliance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [dispatchId]
 * @param {ActionParam.PrimitiveType<"integer">} documentCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} outcome
 * @param {ActionParam.PrimitiveType<"boolean">} [responseDeadlineMet]
 * @param {ActionParam.PrimitiveType<"string">} responseId
 * @param {ActionParam.PrimitiveType<"timestamp">} responseTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordDisclosureResponse extends ActionDefinition<recordDisclosureResponse.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordDisclosureResponse';
    description: 'Logs a received response from a disclosure target, classifying the outcome and checking deadline compliance.';
    displayName: '開示応答を記録する (Record Disclosure Response)';
    modifiedEntities: {
      DisclosureResponse: {
        created: true;
        modified: false;
      };
    };
    parameters: recordDisclosureResponse.ParamsDefinition;
    rid: 'ri.action.record-disclosure-response';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-disclosure-response';

    signatures: recordDisclosureResponse.Signatures;
  };
  apiName: 'recordDisclosureResponse';
  type: 'action';
  unsanitizedApiName: 'record-disclosure-response';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordDisclosureResponse: recordDisclosureResponse = {
  apiName: 'recordDisclosureResponse',
  type: 'action',
  unsanitizedApiName: 'record-disclosure-response',
  osdkMetadata: $osdkMetadata,
};
