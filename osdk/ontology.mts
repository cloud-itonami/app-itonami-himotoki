import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDisclosureRequest = defineObject({
  apiName: "DisclosureRequest",
  displayName: "Disclosure Request",
  pluralDisplayName: "Disclosure Requests",
  description: "A DSAR (個人情報開示請求) or FOIA (行政文書開示請求) filed on behalf of a member or citizen to obtain personal data or administrative documents.",
  primaryKeyPropertyApiName: "requestId",
  titlePropertyApiName: "requestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    requestId: str(),
    requestType: str(),
    statutoryBasis: str(),
    filedAt: ts(),
    deadlineAt: ts(),
    status: str(),
    isEgressPermitted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisclosureTarget = defineObject({
  apiName: "DisclosureTarget",
  displayName: "Disclosure Target",
  pluralDisplayName: "Disclosure Targets",
  description: "A private controller (Discord, Google, LINE, Meta, etc.) or public organ (ministry, agency) to which disclosure requests are directed.",
  primaryKeyPropertyApiName: "targetId",
  titlePropertyApiName: "targetId",
  implementsInterfaces: interfaceMapping,
  properties: {
    targetId: str(),
    targetName: str(),
    targetJurisdiction: str(),
    targetType: str(),
    responseWindowDays: int(),
    isActive: bool(),
    requestId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRequestDispatch = defineObject({
  apiName: "RequestDispatch",
  displayName: "Request Dispatch",
  pluralDisplayName: "Request Dispatchs",
  description: "A dispatched instance of a disclosure request to a specific target, tracking delivery and acknowledgment state.",
  primaryKeyPropertyApiName: "dispatchId",
  titlePropertyApiName: "dispatchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    dispatchId: str(),
    dispatchedAt: ts(),
    deliveryChannel: str(),
    acknowledgedAt: ts(),
    requestId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisclosureResponse = defineObject({
  apiName: "DisclosureResponse",
  displayName: "Disclosure Response",
  pluralDisplayName: "Disclosure Responses",
  description: "A response received from a disclosure target containing the requested records or a denial notice.",
  primaryKeyPropertyApiName: "responseId",
  titlePropertyApiName: "responseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    responseId: str(),
    receivedAt: ts(),
    responseOutcome: str(),
    responsePayloadDigest: str(),
    containsPersonalData: bool(),
    landedAt: ts(),
    dispatchId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppealRecord = defineObject({
  apiName: "AppealRecord",
  displayName: "Appeal Record",
  pluralDisplayName: "Appeal Records",
  description: "An appeal filed against a denied or partially fulfilled disclosure response.",
  primaryKeyPropertyApiName: "appealId",
  titlePropertyApiName: "appealId",
  implementsInterfaces: interfaceMapping,
  properties: {
    appealId: str(),
    appealedAt: ts(),
    appealGrounds: str(),
    appealStatus: str(),
    escalationLevel: int(),
    responseId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberConsent = defineObject({
  apiName: "MemberConsent",
  displayName: "Member Consent",
  pluralDisplayName: "Member Consents",
  description: "A consent record authorizing himotoki to file disclosure requests on behalf of a member for that member's own personal data.",
  primaryKeyPropertyApiName: "consentId",
  titlePropertyApiName: "consentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    consentId: str(),
    memberDid: str(),
    consentGrantedAt: ts(),
    consentRevokedAt: ts(),
    isRevoked: bool(),
    scopeDescription: str(),
    requestId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkRequestDirectedTo = defineLink({
  apiName: "requestDirectedTo",
  one: {
    object: objDisclosureRequest,
    metadata: {
      apiName: "disclosureTargets",
      displayName: "disclosureTargets",
      pluralDisplayName: "disclosureTargets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisclosureTarget,
    metadata: {
      apiName: "requestsDirected",
      displayName: "requestsDirected",
      pluralDisplayName: "requestsDirected",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const linkRequestDispatchedAs = defineLink({
  apiName: "requestDispatchedAs",
  one: {
    object: objDisclosureRequest,
    metadata: {
      apiName: "requestDispatches",
      displayName: "requestDispatches",
      pluralDisplayName: "requestDispatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRequestDispatch,
    metadata: {
      apiName: "parentRequest",
      displayName: "parentRequest",
      pluralDisplayName: "parentRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const linkDispatchReceivedResponse = defineLink({
  apiName: "dispatchReceivedResponse",
  one: {
    object: objRequestDispatch,
    metadata: {
      apiName: "disclosureResponses",
      displayName: "disclosureResponses",
      pluralDisplayName: "disclosureResponses",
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

export const linkResponseAppealedAgainst = defineLink({
  apiName: "responseAppealedAgainst",
  one: {
    object: objDisclosureResponse,
    metadata: {
      apiName: "appealRecords",
      displayName: "appealRecords",
      pluralDisplayName: "appealRecords",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "himotokiDisclosureFilingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "himotokiDisclosureFilingGovernedRecords",
      displayName: "himotokiDisclosureFilingGovernedRecords",
      pluralDisplayName: "himotokiDisclosureFilingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisclosureRequest,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "himotokiDisclosureFilingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "himotokiDisclosureFilingDomainItems",
      displayName: "himotokiDisclosureFilingDomainItems",
      pluralDisplayName: "himotokiDisclosureFilingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisclosureRequest,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionFileDisclosureRequest = defineCreateObjectAction({
  objectType: objDisclosureRequest,
  apiName: "file-disclosure-request",
  displayName: "File Disclosure Request",
  description: "Creates a new DSAR or FOIA disclosure request, validates the member consent, and sets the statutory deadline.",
  status: "active",
  parameterConfiguration: {
    requestId: reqStr(),
    requestType: reqStr(),
    statutoryBasis: reqStr(),
    filedAt: reqTs(),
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
  displayName: "Dispatch Request",
  description: "Dispatches a filed disclosure request to the target via the configured delivery channel, recording the validation digest and execution mode.",
  status: "active",
  parameterConfiguration: {
    dispatchId: reqStr(),
    dispatchedAt: reqTs(),
    deliveryChannel: reqStr(),
    acknowledgedAt: reqTs(),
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
  displayName: "Record Disclosure Response",
  description: "Records a received response from a disclosure target, computing the payload digest and determining whether personal data is contained.",
  status: "active",
  parameterConfiguration: {
    responseId: reqStr(),
    receivedAt: reqTs(),
    responseOutcome: reqStr(),
    responsePayloadDigest: reqStr(),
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
  displayName: "File Appeal",
  description: "Files an appeal against a denied or partially fulfilled disclosure response, linking to the originating response record.",
  status: "active",
  parameterConfiguration: {
    appealId: reqStr(),
    appealedAt: reqTs(),
    appealGrounds: reqStr(),
    appealStatus: reqStr(),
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
  displayName: "Revoke Member Consent",
  description: "Revokes an active member consent, setting the revoked timestamp and flag, and halting any pending requests filed under that consent.",
  status: "active",
  parameterConfiguration: {
    consentId: reqStr(),
    memberDid: reqStr(),
    consentGrantedAt: reqTs(),
    consentRevokedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
