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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    consentGrantedAt: {
      displayName: 'ConsentGrantedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    consentId: {
      displayName: 'ConsentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consentRevokedAt: {
      displayName: 'ConsentRevokedAt';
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
    scopeDescription: {
      displayName: 'ScopeDescription';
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
   * Revokes an active member consent, setting the revoked timestamp and flag, and halting any pending requests filed under that consent.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly consentGrantedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly consentId: ActionParam.PrimitiveType<'string'>;

    readonly consentRevokedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRevoked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly memberDid: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requestId?: ActionParam.PrimitiveType<'string'> | null;

    readonly scopeDescription?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Revokes an active member consent, setting the revoked timestamp and flag, and halting any pending requests filed under that consent.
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
 * Revokes an active member consent, setting the revoked timestamp and flag, and halting any pending requests filed under that consent.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} consentGrantedAt
 * @param {ActionParam.PrimitiveType<"string">} consentId
 * @param {ActionParam.PrimitiveType<"timestamp">} consentRevokedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRevoked]
 * @param {ActionParam.PrimitiveType<"string">} memberDid
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [requestId]
 * @param {ActionParam.PrimitiveType<"string">} [scopeDescription]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokeMemberConsent extends ActionDefinition<revokeMemberConsent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeMemberConsent';
    description: 'Revokes an active member consent, setting the revoked timestamp and flag, and halting any pending requests filed under that consent.';
    displayName: 'Revoke Member Consent';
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
