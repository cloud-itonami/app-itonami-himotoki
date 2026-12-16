import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RequestDispatch } from './RequestDispatch.js';
import type { AppealRecord } from './AppealRecord.js';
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

export namespace DisclosureResponse {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'containsPersonalData'
    | 'createdAt'
    | 'dispatchId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'landedAt'
    | 'ontologyVerificationState'
    | 'receivedAt'
    | 'repositoryAnchorId'
    | 'responseId'
    | 'responseOutcome'
    | 'responsePayloadDigest'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly appealRecords: AppealRecord.ObjectSet;
    readonly originatingDispatch: $SingleLinkAccessor<RequestDispatch>;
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
     *   display name: 'ContainsPersonalData'
     */
    readonly containsPersonalData: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DispatchId'
     */
    readonly dispatchId: $PropType['string'] | undefined;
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
     *   display name: 'LandedAt'
     */
    readonly landedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReceivedAt'
     */
    readonly receivedAt: $PropType['timestamp'] | undefined;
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
    readonly responseId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ResponseOutcome'
     */
    readonly responseOutcome: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResponsePayloadDigest'
     */
    readonly responsePayloadDigest: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DisclosureResponse, DisclosureResponse.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DisclosureResponse.Props = keyof DisclosureResponse.Props,
  > = $Osdk.Instance<DisclosureResponse, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DisclosureResponse.Props = keyof DisclosureResponse.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DisclosureResponse extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DisclosureResponse';
  primaryKeyApiName: 'responseId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DisclosureResponse.ObjectSet;
    props: DisclosureResponse.Props;
    linksType: DisclosureResponse.Links;
    strictProps: DisclosureResponse.StrictProps;
    requiredProps: 'responseId';
    apiName: 'DisclosureResponse';
    description: 'A response received from a disclosure target containing the requested records or a denial notice.';
    displayName: 'Disclosure Response';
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
      appealRecords: $ObjectMetadata.Link<AppealRecord, true>;
      originatingDispatch: $ObjectMetadata.Link<RequestDispatch, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'responseId';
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
       *   display name: 'ContainsPersonalData'
       */
      containsPersonalData: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispatchId'
       */
      dispatchId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'LandedAt'
       */
      landedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReceivedAt'
       */
      receivedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      responseId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResponseOutcome'
       */
      responseOutcome: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResponsePayloadDigest'
       */
      responsePayloadDigest: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.DisclosureResponse';
    status: 'ACTIVE';
    titleProperty: 'responseId';
    type: 'object';
    visibility: undefined;
  };
}

export const DisclosureResponse = {
  type: 'object',
  apiName: 'DisclosureResponse',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'responseId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DisclosureResponse',
  },
} satisfies DisclosureResponse & { internalDoNotUseMetadata: { rid: string } } as DisclosureResponse;
