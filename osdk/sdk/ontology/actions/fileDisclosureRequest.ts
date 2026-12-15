import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileDisclosureRequest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appealId: {
      displayName: 'AppealId';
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
    deadlineDays: {
      displayName: 'DeadlineDays';
      multiplicity: false;
      nullable: true;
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
    filingTimestamp: {
      displayName: 'FilingTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isConsentVerified: {
      displayName: 'IsConsentVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    requestId: {
      displayName: 'RequestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestType: {
      displayName: 'RequestType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    statutoryBasis: {
      displayName: 'StatutoryBasis';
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
   * Creates a new disclosure request record after verifying member consent and selecting the target entity.
   */
  export interface Params {
    readonly appealId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deadlineDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filingTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConsentVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly requestId: ActionParam.PrimitiveType<'string'>;

    readonly requestType: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly statutoryBasis: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new disclosure request record after verifying member consent and selecting the target entity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileDisclosureRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileDisclosureRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new disclosure request record after verifying member consent and selecting the target entity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [appealId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [deadlineDays]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} filingTimestamp
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConsentVerified]
 * @param {ActionParam.PrimitiveType<"string">} requestId
 * @param {ActionParam.PrimitiveType<"string">} requestType
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"string">} statutoryBasis
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileDisclosureRequest extends ActionDefinition<fileDisclosureRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileDisclosureRequest';
    description: 'Creates a new disclosure request record after verifying member consent and selecting the target entity.';
    displayName: '開示請求を提起する (File Disclosure Request)';
    modifiedEntities: {
      DisclosureRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: fileDisclosureRequest.ParamsDefinition;
    rid: 'ri.action.file-disclosure-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-disclosure-request';

    signatures: fileDisclosureRequest.Signatures;
  };
  apiName: 'fileDisclosureRequest';
  type: 'action';
  unsanitizedApiName: 'file-disclosure-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileDisclosureRequest: fileDisclosureRequest = {
  apiName: 'fileDisclosureRequest',
  type: 'action',
  unsanitizedApiName: 'file-disclosure-request',
  osdkMetadata: $osdkMetadata,
};
