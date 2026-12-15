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

export namespace RequestDispatch {
  export type PropertyKeys =
    | 'acknowledgmentReceived'
    | 'channel'
    | 'createdAt'
    | 'dispatchId'
    | 'dispatchTimestamp'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'retryCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly responses: DisclosureResponse.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AcknowledgmentReceived'
     */
    readonly acknowledgmentReceived: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Channel'
     */
    readonly channel: $PropType['string'] | undefined;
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
    readonly dispatchId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DispatchTimestamp'
     */
    readonly dispatchTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'RetryCount'
     */
    readonly retryCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RequestDispatch, RequestDispatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RequestDispatch.Props = keyof RequestDispatch.Props,
  > = $Osdk.Instance<RequestDispatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RequestDispatch.Props = keyof RequestDispatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RequestDispatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RequestDispatch';
  primaryKeyApiName: 'dispatchId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RequestDispatch.ObjectSet;
    props: RequestDispatch.Props;
    linksType: RequestDispatch.Links;
    strictProps: RequestDispatch.StrictProps;
    requiredProps: 'dispatchId';
    apiName: 'RequestDispatch';
    description: 'The outbound transmission of a disclosure request to a specific target entity (private controller or public organ).';
    displayName: '請求送付 (Request Dispatch)';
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
      responses: $ObjectMetadata.Link<DisclosureResponse, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'dispatchId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AcknowledgmentReceived'
       */
      acknowledgmentReceived: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Channel'
       */
      channel: $PropertyDef<'string', 'nullable', 'single'>;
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
      dispatchId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispatchTimestamp'
       */
      dispatchTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'RetryCount'
       */
      retryCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.RequestDispatch';
    status: 'ACTIVE';
    titleProperty: 'dispatchId';
    type: 'object';
    visibility: undefined;
  };
}

export const RequestDispatch = {
  type: 'object',
  apiName: 'RequestDispatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'dispatchId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RequestDispatch',
  },
} satisfies RequestDispatch & { internalDoNotUseMetadata: { rid: string } } as RequestDispatch;
