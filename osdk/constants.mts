export const REPO_FULL_NAME = "cloud-itonami/app-itonami-org-apqc-pcf" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-org-apqc-pcf-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.apqcpcfcatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOrgApqcPcf" as const;
export const ONTOLOGY_DISPLAY_NAME = "APQC PCF Process Classification Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing the APQC Process Classification Framework catalog, citations, and Kotoba-verified process hierarchy across L1–L5 layers." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/apqc-pcf-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PcfCategory": "entityId",
  "CitationRecord": "entityId",
  "ProcessDefinition": "entityId",
  "CatalogVersion": "entityId",
  "KotobaVerification": "entityId",
  "VendorMapping": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "promote-pcf-category": {
    "objectType": "PcfCategory",
    "primaryKey": "entityId"
  },
  "verify-citation-url": {
    "objectType": "CitationRecord",
    "primaryKey": "entityId"
  },
  "cut-catalog-version": {
    "objectType": "CatalogVersion",
    "primaryKey": "entityId"
  },
  "run-kotoba-verification": {
    "objectType": "KotobaVerification",
    "primaryKey": "entityId"
  },
  "approve-vendor-mapping": {
    "objectType": "VendorMapping",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
