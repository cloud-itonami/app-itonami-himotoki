import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileAppeal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appealedAt: {
      displayName: 'AppealedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    appealGrounds: {
      displayName: 'AppealGrounds';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    appealId: {
      displayName: 'AppealId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    appealStatus: {
      displayName: 'AppealStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    escalationLevel: {
      displayName: 'EscalationLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    responseId: {
      displayName: 'ResponseId';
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
   * Files an appeal against a denied or partially fulfilled disclosure response, linking to the originating response record.
   */
  export interface Params {
    readonly appealedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly appealGrounds: ActionParam.PrimitiveType<'string'>;

    readonly appealId: ActionParam.PrimitiveType<'string'>;

    readonly appealStatus: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly escalationLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly responseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Files an appeal against a denied or partially fulfilled disclosure response, linking to the originating response record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileAppeal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileAppeal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Files an appeal against a denied or partially fulfilled disclosure response, linking to the originating response record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} appealedAt
 * @param {ActionParam.PrimitiveType<"string">} appealGrounds
 * @param {ActionParam.PrimitiveType<"string">} appealId
 * @param {ActionParam.PrimitiveType<"string">} appealStatus
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} [escalationLevel]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [responseId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileAppeal extends ActionDefinition<fileAppeal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileAppeal';
    description: 'Files an appeal against a denied or partially fulfilled disclosure response, linking to the originating response record.';
    displayName: 'File Appeal';
    modifiedEntities: {
      AppealRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: fileAppeal.ParamsDefinition;
    rid: 'ri.action.file-appeal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-appeal';

    signatures: fileAppeal.Signatures;
  };
  apiName: 'fileAppeal';
  type: 'action';
  unsanitizedApiName: 'file-appeal';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileAppeal: fileAppeal = {
  apiName: 'fileAppeal',
  type: 'action',
  unsanitizedApiName: 'file-appeal',
  osdkMetadata: $osdkMetadata,
};
