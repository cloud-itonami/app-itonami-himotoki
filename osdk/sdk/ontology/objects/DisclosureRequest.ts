import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MemberConsent } from './MemberConsent.js';
import type { DisclosureTarget } from './DisclosureTarget.js';
import type { RequestDispatch } from './RequestDispatch.js';
import type { RepositoryAnchor } from './RepositoryAnchor.js';
import type { SekaiShushuDomain } from './SekaiShushuDomain.js';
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

export namespace DisclosureRequest {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'deadlineAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'filedAt'
    | 'governanceStatus'
    | 'isEgressPermitted'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'requestId'
    | 'requestType'
    | 'status'
    | 'statutoryBasis'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly canonicalDomain: $SingleLinkAccessor<SekaiShushuDomain>;
    readonly disclosureTargets: DisclosureTarget.ObjectSet;
    readonly memberConsents: MemberConsent.ObjectSet;
    readonly repositoryAnchor: $SingleLinkAccessor<RepositoryAnchor>;
    readonly requestDispatches: RequestDispatch.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'DeadlineAt'
     */
    readonly deadlineAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FiledAt'
     */
    readonly filedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsEgressPermitted'
     */
    readonly isEgressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'RequestId'
     */
    readonly requestId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RequestType'
     */
    readonly requestType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatutoryBasis'
     */
    readonly statutoryBasis: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DisclosureRequest, DisclosureRequest.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DisclosureRequest.Props = keyof DisclosureRequest.Props,
  > = $Osdk.Instance<DisclosureRequest, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DisclosureRequest.Props = keyof DisclosureRequest.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DisclosureRequest extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DisclosureRequest';
  primaryKeyApiName: 'requestId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DisclosureRequest.ObjectSet;
    props: DisclosureRequest.Props;
    linksType: DisclosureRequest.Links;
    strictProps: DisclosureRequest.StrictProps;
    requiredProps: 'requestId';
    apiName: 'DisclosureRequest';
    description: 'A DSAR (個人情報開示請求) or FOIA (行政文書開示請求) filed on behalf of a member or citizen to obtain personal data or administrative documents.';
    displayName: 'Disclosure Request';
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
      canonicalDomain: $ObjectMetadata.Link<SekaiShushuDomain, false>;
      disclosureTargets: $ObjectMetadata.Link<DisclosureTarget, true>;
      memberConsents: $ObjectMetadata.Link<MemberConsent, true>;
      repositoryAnchor: $ObjectMetadata.Link<RepositoryAnchor, false>;
      requestDispatches: $ObjectMetadata.Link<RequestDispatch, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'requestId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'DeadlineAt'
       */
      deadlineAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FiledAt'
       */
      filedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsEgressPermitted'
       */
      isEgressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'RequestId'
       */
      requestId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestType'
       */
      requestType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatutoryBasis'
       */
      statutoryBasis: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.DisclosureRequest';
    status: 'ACTIVE';
    titleProperty: 'requestId';
    type: 'object';
    visibility: undefined;
  };
}

export const DisclosureRequest = {
  type: 'object',
  apiName: 'DisclosureRequest',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'requestId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DisclosureRequest',
  },
} satisfies DisclosureRequest & { internalDoNotUseMetadata: { rid: string } } as DisclosureRequest;
