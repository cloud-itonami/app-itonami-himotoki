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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    containsPersonalData: {
      displayName: 'ContainsPersonalData';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
      nullable: true;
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
    landedAt: {
      displayName: 'LandedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    receivedAt: {
      displayName: 'ReceivedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    responseId: {
      displayName: 'ResponseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    responseOutcome: {
      displayName: 'ResponseOutcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    responsePayloadDigest: {
      displayName: 'ResponsePayloadDigest';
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
   * Records a received response from a disclosure target, computing the payload digest and determining whether personal data is contained.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly containsPersonalData?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly landedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly receivedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly responseId: ActionParam.PrimitiveType<'string'>;

    readonly responseOutcome: ActionParam.PrimitiveType<'string'>;

    readonly responsePayloadDigest: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a received response from a disclosure target, computing the payload digest and determining whether personal data is contained.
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
 * Records a received response from a disclosure target, computing the payload digest and determining whether personal data is contained.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"boolean">} [containsPersonalData]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [dispatchId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [landedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} receivedAt
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} responseId
 * @param {ActionParam.PrimitiveType<"string">} responseOutcome
 * @param {ActionParam.PrimitiveType<"string">} responsePayloadDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordDisclosureResponse extends ActionDefinition<recordDisclosureResponse.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordDisclosureResponse';
    description: 'Records a received response from a disclosure target, computing the payload digest and determining whether personal data is contained.';
    displayName: 'Record Disclosure Response';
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
