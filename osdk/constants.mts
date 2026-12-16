export const REPO_FULL_NAME = "cloud-itonami/app-itonami-himotoki" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-himotoki-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.himotokidisclosurefiling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHimotoki" as const;
export const ONTOLOGY_DISPLAY_NAME = "Himotoki Disclosure-Request Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the himotoki actor's active-outbound disclosure-request lifecycle: filing DSAR/FOIA requests on behalf of consenting members, tracking dispatches, recording responses, and managing appeal" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "himotokiDisclosureFilingToRepositoryAnchor",
    "fromObject": "DisclosureRequest",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "himotokiDisclosureFilingToCanonicalParent",
    "fromObject": "DisclosureRequest",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/himotoki-disclosure-filing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DisclosureRequest": "requestId",
  "DisclosureTarget": "targetId",
  "RequestDispatch": "dispatchId",
  "DisclosureResponse": "responseId",
  "AppealRecord": "appealId",
  "MemberConsent": "consentId"
} as const;
export const ACTION_BINDINGS = {
  "file-disclosure-request": {
    "objectType": "DisclosureRequest",
    "primaryKey": "requestId"
  },
  "dispatch-request": {
    "objectType": "RequestDispatch",
    "primaryKey": "dispatchId"
  },
  "record-disclosure-response": {
    "objectType": "DisclosureResponse",
    "primaryKey": "responseId"
  },
  "file-appeal": {
    "objectType": "AppealRecord",
    "primaryKey": "appealId"
  },
  "revoke-member-consent": {
    "objectType": "MemberConsent",
    "primaryKey": "consentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
