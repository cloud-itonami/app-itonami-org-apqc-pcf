<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-org-apqc-pcf — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-org-apqc-pcf-v1`
- **Display Name**: APQC PCF Catalog Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `apqcPcfCatalogToRepositoryAnchor` -> `gov.RepositoryAnchor`, `apqcPcfCatalogToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PcfCategory` (PK: `entityId`) — A top-level or nested category within the APQC Process Classification Framework hierarchy.
- `ProcessDefinition` (PK: `entityId`) — A leaf-level process entry within the PCF, describing a specific business process at a given level.
- `CitationRecord` (PK: `entityId`) — A bibliographic citation backing a PCF entry, with a URL that must pass live-fetch verification.
- `VendorMapping` (PK: `entityId`) — A mapping between an APQC PCF process and a vendor-specific process identifier.
- `CatalogVersion` (PK: `entityId`) — An immutable snapshot of the PCF catalog at a given release point.
- `KotobaVerification` (PK: `entityId`) — A Kotoba S-form verification run against the PCF catalog, producing pass/fail results.
