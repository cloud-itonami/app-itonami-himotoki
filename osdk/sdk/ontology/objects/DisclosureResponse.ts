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
    | 'createdAt'
    | 'dispatchId'
    | 'documentCount'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'outcome'
    | 'responseDeadlineMet'
    | 'responseId'
    | 'responseTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly appeals: AppealRecord.ObjectSet;
    readonly originatingDispatch: $SingleLinkAccessor<RequestDispatch>;
  }

  export interface Props {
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
     *   display name: 'DocumentCount'
     */
    readonly documentCount: $PropType['integer'] | undefined;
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
     *   display name: 'Outcome'
     */
    readonly outcome: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResponseDeadlineMet'
     */
    readonly responseDeadlineMet: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResponseId'
     */
    readonly responseId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ResponseTimestamp'
     */
    readonly responseTimestamp: $PropType['timestamp'] | undefined;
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
    description: 'The response received from a disclosure target containing requested records or a denial notice.';
    displayName: '開示応答 (Disclosure Response)';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      appeals: $ObjectMetadata.Link<AppealRecord, true>;
      originatingDispatch: $ObjectMetadata.Link<RequestDispatch, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'responseId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'DocumentCount'
       */
      documentCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'Outcome'
       */
      outcome: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResponseDeadlineMet'
       */
      responseDeadlineMet: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResponseId'
       */
      responseId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResponseTimestamp'
       */
      responseTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
