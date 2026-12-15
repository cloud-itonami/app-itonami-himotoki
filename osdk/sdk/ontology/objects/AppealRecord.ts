import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DisclosureResponse } from './DisclosureResponse.js';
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

export namespace AppealRecord {
  export type PropertyKeys =
    | 'appealGrounds'
    | 'appealId'
    | 'appealStatus'
    | 'appealTimestamp'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'originalRequestId'
    | 'responseId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly appealedRequests: DisclosureRequest.ObjectSet;
    readonly appealedResponse: $SingleLinkAccessor<DisclosureResponse>;
  }

  export interface Props {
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
     *   display name: 'AppealTimestamp'
     */
    readonly appealTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'OriginalRequestId'
     */
    readonly originalRequestId: $PropType['string'] | undefined;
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
    description: 'An appeal filed when a disclosure request is denied or partially fulfilled.';
    displayName: '不服申立て (Appeal Record)';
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
      appealedRequests: $ObjectMetadata.Link<DisclosureRequest, true>;
      appealedResponse: $ObjectMetadata.Link<DisclosureResponse, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'appealId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'AppealTimestamp'
       */
      appealTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'OriginalRequestId'
       */
      originalRequestId: $PropertyDef<'string', 'nullable', 'single'>;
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
