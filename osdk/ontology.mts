import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-himotoki under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDisclosureRequest = defineObject({
  apiName: "DisclosureRequest",
  displayName: "開示請求 (Disclosure Request)",
  pluralDisplayName: "開示請求 (Disclosure Request)s",
  description: "A filed request for personal data (DSAR) or administrative documents (FOIA) on behalf of a consenting member.",
  primaryKeyPropertyApiName: "requestId",
  titlePropertyApiName: "requestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    requestId: str(),
    requestType: str(),
    statutoryBasis: str(),
    filingTimestamp: ts(),
    status: str(),
    deadlineDays: int(),
    isConsentVerified: bool(),
    appealId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRequestDispatch = defineObject({
  apiName: "RequestDispatch",
  displayName: "請求送付 (Request Dispatch)",
  pluralDisplayName: "請求送付 (Request Dispatch)s",
  description: "The outbound transmission of a disclosure request to a specific target entity (private controller or public organ).",
  primaryKeyPropertyApiName: "dispatchId",
  titlePropertyApiName: "dispatchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    dispatchId: str(),
    channel: str(),
    dispatchTimestamp: ts(),
    acknowledgmentReceived: bool(),
    retryCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisclosureTarget = defineObject({
  apiName: "DisclosureTarget",
  displayName: "開示先 (Disclosure Target)",
  pluralDisplayName: "開示先 (Disclosure Target)s",
  description: "A registered entity (private controller or public organ) to which disclosure requests are directed.",
  primaryKeyPropertyApiName: "targetId",
  titlePropertyApiName: "targetId",
  implementsInterfaces: interfaceMapping,
  properties: {
    targetId: str(),
    entityName: str(),
    entityType: str(),
    jurisdiction: str(),
    contactEndpoint: str(),
    isActive: bool(),
    requestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppealRecord = defineObject({
  apiName: "AppealRecord",
  displayName: "不服申立て (Appeal Record)",
  pluralDisplayName: "不服申立て (Appeal Record)s",
  description: "An appeal filed when a disclosure request is denied or partially fulfilled.",
  primaryKeyPropertyApiName: "appealId",
  titlePropertyApiName: "appealId",
  implementsInterfaces: interfaceMapping,
  properties: {
    appealId: str(),
    originalRequestId: str(),
    appealGrounds: str(),
    appealTimestamp: ts(),
    appealStatus: str(),
    responseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisclosureResponse = defineObject({
  apiName: "DisclosureResponse",
  displayName: "開示応答 (Disclosure Response)",
  pluralDisplayName: "開示応答 (Disclosure Response)s",
  description: "The response received from a disclosure target containing requested records or a denial notice.",
  primaryKeyPropertyApiName: "responseId",
  titlePropertyApiName: "responseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    responseId: str(),
    responseTimestamp: ts(),
    outcome: str(),
    documentCount: int(),
    responseDeadlineMet: bool(),
    dispatchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberConsent = defineObject({
  apiName: "MemberConsent",
  displayName: "同意記録 (Member Consent)",
  pluralDisplayName: "同意記録 (Member Consent)s",
  description: "A verified consent record authorizing himotoki to exercise disclosure rights on behalf of a member.",
  primaryKeyPropertyApiName: "consentId",
  titlePropertyApiName: "consentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    consentId: str(),
    memberDid: str(),
    consentScope: str(),
    consentTimestamp: ts(),
    isRevoked: bool(),
    revocationTimestamp: ts(),
    requestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRequestFiledFor = defineLink({
  apiName: "requestFiledFor",
  one: {
    object: objDisclosureRequest,
    metadata: {
      apiName: "memberConsents",
      displayName: "memberConsents",
      pluralDisplayName: "memberConsents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberConsent,
    metadata: {
      apiName: "requestsFiledUnder",
      displayName: "requestsFiledUnder",
      pluralDisplayName: "requestsFiledUnder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const linkRequestDispatchedTo = defineLink({
  apiName: "requestDispatchedTo",
  one: {
    object: objDisclosureRequest,
    metadata: {
      apiName: "dispatchTargets",
      displayName: "dispatchTargets",
      pluralDisplayName: "dispatchTargets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisclosureTarget,
    metadata: {
      apiName: "requestsDispatched",
      displayName: "requestsDispatched",
      pluralDisplayName: "requestsDispatched",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const linkDispatchYieldsResponse = defineLink({
  apiName: "dispatchYieldsResponse",
  one: {
    object: objRequestDispatch,
    metadata: {
      apiName: "responses",
      displayName: "responses",
      pluralDisplayName: "responses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisclosureResponse,
    metadata: {
      apiName: "originatingDispatch",
      displayName: "originatingDispatch",
      pluralDisplayName: "originatingDispatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "dispatchId",
});

export const linkResponseAppealed = defineLink({
  apiName: "responseAppealed",
  one: {
    object: objDisclosureResponse,
    metadata: {
      apiName: "appeals",
      displayName: "appeals",
      pluralDisplayName: "appeals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppealRecord,
    metadata: {
      apiName: "appealedResponse",
      displayName: "appealedResponse",
      pluralDisplayName: "appealedResponse",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "responseId",
});

export const linkAppealReferencesRequest = defineLink({
  apiName: "appealReferencesRequest",
  one: {
    object: objAppealRecord,
    metadata: {
      apiName: "appealedRequests",
      displayName: "appealedRequests",
      pluralDisplayName: "appealedRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisclosureRequest,
    metadata: {
      apiName: "originatingAppeal",
      displayName: "originatingAppeal",
      pluralDisplayName: "originatingAppeal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "appealId",
});

export const actionFileDisclosureRequest = defineCreateObjectAction({
  objectType: objDisclosureRequest,
  apiName: "file-disclosure-request",
  displayName: "開示請求を提起する (File Disclosure Request)",
  description: "Creates a new disclosure request record after verifying member consent and selecting the target entity.",
  status: "active",
  parameterConfiguration: {
    requestId: reqStr(),
    requestType: reqStr(),
    statutoryBasis: reqStr(),
    filingTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRequest = defineCreateObjectAction({
  objectType: objRequestDispatch,
  apiName: "dispatch-request",
  displayName: "請求を送付する (Dispatch Request)",
  description: "Transmits a filed disclosure request to the designated target entity via the specified channel.",
  status: "active",
  parameterConfiguration: {
    dispatchId: reqStr(),
    channel: reqStr(),
    dispatchTimestamp: reqTs(),
    acknowledgmentReceived: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordDisclosureResponse = defineCreateObjectAction({
  objectType: objDisclosureResponse,
  apiName: "record-disclosure-response",
  displayName: "開示応答を記録する (Record Disclosure Response)",
  description: "Logs a received response from a disclosure target, classifying the outcome and checking deadline compliance.",
  status: "active",
  parameterConfiguration: {
    responseId: reqStr(),
    responseTimestamp: reqTs(),
    outcome: reqStr(),
    documentCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileAppeal = defineCreateObjectAction({
  objectType: objAppealRecord,
  apiName: "file-appeal",
  displayName: "不服申立てを提起する (File Appeal)",
  description: "Creates an appeal record linked to a denied or partially-fulfilled disclosure response.",
  status: "active",
  parameterConfiguration: {
    appealId: reqStr(),
    originalRequestId: reqStr(),
    appealGrounds: reqStr(),
    appealTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeMemberConsent = defineCreateObjectAction({
  objectType: objMemberConsent,
  apiName: "revoke-member-consent",
  displayName: "同意を撤回する (Revoke Member Consent)",
  description: "Marks a member consent record as revoked, halting any pending requests filed under that consent.",
  status: "active",
  parameterConfiguration: {
    consentId: reqStr(),
    memberDid: reqStr(),
    consentScope: reqStr(),
    consentTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
