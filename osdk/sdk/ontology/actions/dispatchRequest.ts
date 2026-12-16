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
    acknowledgedAt: {
      displayName: 'AcknowledgedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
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
    deliveryChannel: {
      displayName: 'DeliveryChannel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dispatchedAt: {
      displayName: 'DispatchedAt';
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
    requestId: {
      displayName: 'RequestId';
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
   * Dispatches a filed disclosure request to the target via the configured delivery channel, recording the validation digest and execution mode.
   */
  export interface Params {
    readonly acknowledgedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveryChannel: ActionParam.PrimitiveType<'string'>;

    readonly dispatchedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requestId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatches a filed disclosure request to the target via the configured delivery channel, recording the validation digest and execution mode.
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
 * Dispatches a filed disclosure request to the target via the configured delivery channel, recording the validation digest and execution mode.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} acknowledgedAt
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} deliveryChannel
 * @param {ActionParam.PrimitiveType<"timestamp">} dispatchedAt
 * @param {ActionParam.PrimitiveType<"string">} dispatchId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [requestId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchRequest extends ActionDefinition<dispatchRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchRequest';
    description: 'Dispatches a filed disclosure request to the target via the configured delivery channel, recording the validation digest and execution mode.';
    displayName: 'Dispatch Request';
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
