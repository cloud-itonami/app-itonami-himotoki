import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revokeMemberConsent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consentId: {
      displayName: 'ConsentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consentScope: {
      displayName: 'ConsentScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consentTimestamp: {
      displayName: 'ConsentTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isRevoked: {
      displayName: 'IsRevoked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    memberDid: {
      displayName: 'MemberDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestId: {
      displayName: 'RequestId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    revocationTimestamp: {
      displayName: 'RevocationTimestamp';
      multiplicity: false;
      nullable: true;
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
   * Marks a member consent record as revoked, halting any pending requests filed under that consent.
   */
  export interface Params {
    readonly consentId: ActionParam.PrimitiveType<'string'>;

    readonly consentScope: ActionParam.PrimitiveType<'string'>;

    readonly consentTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRevoked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly memberDid: ActionParam.PrimitiveType<'string'>;

    readonly requestId?: ActionParam.PrimitiveType<'string'> | null;

    readonly revocationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a member consent record as revoked, halting any pending requests filed under that consent.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeMemberConsent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeMemberConsent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a member consent record as revoked, halting any pending requests filed under that consent.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} consentId
 * @param {ActionParam.PrimitiveType<"string">} consentScope
 * @param {ActionParam.PrimitiveType<"timestamp">} consentTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRevoked]
 * @param {ActionParam.PrimitiveType<"string">} memberDid
 * @param {ActionParam.PrimitiveType<"string">} [requestId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [revocationTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokeMemberConsent extends ActionDefinition<revokeMemberConsent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeMemberConsent';
    description: 'Marks a member consent record as revoked, halting any pending requests filed under that consent.';
    displayName: '同意を撤回する (Revoke Member Consent)';
    modifiedEntities: {
      MemberConsent: {
        created: true;
        modified: false;
      };
    };
    parameters: revokeMemberConsent.ParamsDefinition;
    rid: 'ri.action.revoke-member-consent';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-member-consent';

    signatures: revokeMemberConsent.Signatures;
  };
  apiName: 'revokeMemberConsent';
  type: 'action';
  unsanitizedApiName: 'revoke-member-consent';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeMemberConsent: revokeMemberConsent = {
  apiName: 'revokeMemberConsent',
  type: 'action',
  unsanitizedApiName: 'revoke-member-consent',
  osdkMetadata: $osdkMetadata,
};
