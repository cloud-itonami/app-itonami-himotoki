import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DisclosureRequest } from './DisclosureRequest.js';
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

export namespace DisclosureTarget {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'requestId'
    | 'responseWindowDays'
    | 'targetId'
    | 'targetJurisdiction'
    | 'targetName'
    | 'targetType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly requestsDirected: $SingleLinkAccessor<DisclosureRequest>;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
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
    readonly requestId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResponseWindowDays'
     */
    readonly responseWindowDays: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetId'
     */
    readonly targetId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TargetJurisdiction'
     */
    readonly targetJurisdiction: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetName'
     */
    readonly targetName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetType'
     */
    readonly targetType: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DisclosureTarget, DisclosureTarget.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DisclosureTarget.Props = keyof DisclosureTarget.Props,
  > = $Osdk.Instance<DisclosureTarget, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DisclosureTarget.Props = keyof DisclosureTarget.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DisclosureTarget extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DisclosureTarget';
  primaryKeyApiName: 'targetId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DisclosureTarget.ObjectSet;
    props: DisclosureTarget.Props;
    linksType: DisclosureTarget.Links;
    strictProps: DisclosureTarget.StrictProps;
    requiredProps: 'targetId';
    apiName: 'DisclosureTarget';
    description: 'A private controller (Discord, Google, LINE, Meta, etc.) or public organ (ministry, agency) to which disclosure requests are directed.';
    displayName: 'Disclosure Target';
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
      requestsDirected: $ObjectMetadata.Link<DisclosureRequest, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'targetId';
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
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
      requestId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResponseWindowDays'
       */
      responseWindowDays: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetId'
       */
      targetId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetJurisdiction'
       */
      targetJurisdiction: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetName'
       */
      targetName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetType'
       */
      targetType: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.DisclosureTarget';
    status: 'ACTIVE';
    titleProperty: 'targetId';
    type: 'object';
    visibility: undefined;
  };
}

export const DisclosureTarget = {
  type: 'object',
  apiName: 'DisclosureTarget',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'targetId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DisclosureTarget',
  },
} satisfies DisclosureTarget & { internalDoNotUseMetadata: { rid: string } } as DisclosureTarget;
