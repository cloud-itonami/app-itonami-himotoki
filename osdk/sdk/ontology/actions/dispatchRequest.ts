import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchRequest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acknowledgmentReceived: {
      displayName: 'AcknowledgmentReceived';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    channel: {
      displayName: 'Channel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchId: {
      displayName: 'DispatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dispatchTimestamp: {
      displayName: 'DispatchTimestamp';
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
    retryCount: {
      displayName: 'RetryCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Transmits a filed disclosure request to the designated target entity via the specified channel.
   */
  export interface Params {
    readonly acknowledgmentReceived: ActionParam.PrimitiveType<'boolean'>;

    readonly channel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchId: ActionParam.PrimitiveType<'string'>;

    readonly dispatchTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly retryCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transmits a filed disclosure request to the designated target entity via the specified channel.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transmits a filed disclosure request to the designated target entity via the specified channel.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} acknowledgmentReceived
 * @param {ActionParam.PrimitiveType<"string">} channel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dispatchId
 * @param {ActionParam.PrimitiveType<"timestamp">} dispatchTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [retryCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchRequest extends ActionDefinition<dispatchRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchRequest';
    description: 'Transmits a filed disclosure request to the designated target entity via the specified channel.';
    displayName: '請求を送付する (Dispatch Request)';
    modifiedEntities: {
      RequestDispatch: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchRequest.ParamsDefinition;
    rid: 'ri.action.dispatch-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-request';

    signatures: dispatchRequest.Signatures;
  };
  apiName: 'dispatchRequest';
  type: 'action';
  unsanitizedApiName: 'dispatch-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchRequest: dispatchRequest = {
  apiName: 'dispatchRequest',
  type: 'action',
  unsanitizedApiName: 'dispatch-request',
  osdkMetadata: $osdkMetadata,
};
