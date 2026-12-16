<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-himotoki — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-himotoki-v1`
- **Display Name**: Himotoki Disclosure-Request Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `himotokiDisclosureFilingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `himotokiDisclosureFilingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `DisclosureRequest` (PK: `requestId`) — A DSAR (個人情報開示請求) or FOIA (行政文書開示請求) filed on behalf of a member or citizen to obtain personal data or administrative documents.
- `DisclosureTarget` (PK: `targetId`) — A private controller (Discord, Google, LINE, Meta, etc.) or public organ (ministry, agency) to which disclosure requests are directed.
- `RequestDispatch` (PK: `dispatchId`) — A dispatched instance of a disclosure request to a specific target, tracking delivery and acknowledgment state.
- `DisclosureResponse` (PK: `responseId`) — A response received from a disclosure target containing the requested records or a denial notice.
- `AppealRecord` (PK: `appealId`) — An appeal filed against a denied or partially fulfilled disclosure response.
- `MemberConsent` (PK: `consentId`) — A consent record authorizing himotoki to file disclosure requests on behalf of a member for that member's own personal data.
