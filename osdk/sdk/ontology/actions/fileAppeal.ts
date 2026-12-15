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
      nullable: true;
      type: 'string';
    };
    appealTimestamp: {
      displayName: 'AppealTimestamp';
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
    originalRequestId: {
      displayName: 'OriginalRequestId';
      multiplicity: false;
      nullable: false;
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
   * Creates an appeal record linked to a denied or partially-fulfilled disclosure response.
   */
  export interface Params {
    readonly appealGrounds: ActionParam.PrimitiveType<'string'>;

    readonly appealId: ActionParam.PrimitiveType<'string'>;

    readonly appealStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly appealTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly originalRequestId: ActionParam.PrimitiveType<'string'>;

    readonly responseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates an appeal record linked to a denied or partially-fulfilled disclosure response.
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
 * Creates an appeal record linked to a denied or partially-fulfilled disclosure response.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} appealGrounds
 * @param {ActionParam.PrimitiveType<"string">} appealId
 * @param {ActionParam.PrimitiveType<"string">} [appealStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} appealTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} originalRequestId
 * @param {ActionParam.PrimitiveType<"string">} [responseId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileAppeal extends ActionDefinition<fileAppeal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileAppeal';
    description: 'Creates an appeal record linked to a denied or partially-fulfilled disclosure response.';
    displayName: '不服申立てを提起する (File Appeal)';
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
