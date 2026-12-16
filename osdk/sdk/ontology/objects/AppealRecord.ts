import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DisclosureResponse } from './DisclosureResponse.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace AppealRecord {
  export type PropertyKeys =
    | 'appealedAt'
    | 'appealGrounds'
    | 'appealId'
    | 'appealStatus'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'escalationLevel'
    | 'executionMode'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'responseId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly appealedResponse: $SingleLinkAccessor<DisclosureResponse>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AppealedAt'
     */
    readonly appealedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AppealGrounds'
     */
    readonly appealGrounds: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AppealId'
     */
    readonly appealId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AppealStatus'
     */
    readonly appealStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EscalationLevel'
     */
    readonly escalationLevel: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResponseId'
     */
    readonly responseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AppealRecord, AppealRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AppealRecord.Props = keyof AppealRecord.Props,
  > = $Osdk.Instance<AppealRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AppealRecord.Props = keyof AppealRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AppealRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AppealRecord';
  primaryKeyApiName: 'appealId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AppealRecord.ObjectSet;
    props: AppealRecord.Props;
    linksType: AppealRecord.Links;
    strictProps: AppealRecord.StrictProps;
    requiredProps: 'appealId';
    apiName: 'AppealRecord';
    description: 'An appeal filed against a denied or partially fulfilled disclosure response.';
    displayName: 'Appeal Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      appealedResponse: $ObjectMetadata.Link<DisclosureResponse, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'appealId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AppealedAt'
       */
      appealedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AppealGrounds'
       */
      appealGrounds: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AppealId'
       */
      appealId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AppealStatus'
       */
      appealStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EscalationLevel'
       */
      escalationLevel: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResponseId'
       */
      responseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.AppealRecord';
    status: 'ACTIVE';
    titleProperty: 'appealId';
    type: 'object';
    visibility: undefined;
  };
}

export const AppealRecord = {
  type: 'object',
  apiName: 'AppealRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'appealId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AppealRecord',
  },
} satisfies AppealRecord & { internalDoNotUseMetadata: { rid: string } } as AppealRecord;
