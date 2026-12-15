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
  description: "Common governed interface for cloud-itonami/app-itonami-org-apqc-pcf under ADR-2608130100 and ADR-0093.",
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

export const objPcfCategory = defineObject({
  apiName: "PcfCategory",
  displayName: "PCF Category",
  pluralDisplayName: "PCF Categorys",
  description: "A single node in the APQC Process Classification Framework hierarchy at any level (L1–L5).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    categoryCode: str(),
    categoryName: str(),
    level: int(),
    isActive: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCitationRecord = defineObject({
  apiName: "CitationRecord",
  displayName: "Citation Record",
  pluralDisplayName: "Citation Records",
  description: "A bibliographic citation backing a PCF category or process definition, with a live-fetch verification gate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUrl: str(),
    title: str(),
    publisher: str(),
    fetchVerified: bool(),
    verifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessDefinition = defineObject({
  apiName: "ProcessDefinition",
  displayName: "Process Definition",
  pluralDisplayName: "Process Definitions",
  description: "A detailed process description at L3–L5, linked to its parent category and supporting citations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    processCode: str(),
    processName: str(),
    level: int(),
    description: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCatalogVersion = defineObject({
  apiName: "CatalogVersion",
  displayName: "Catalog Version",
  pluralDisplayName: "Catalog Versions",
  description: "A versioned snapshot of the PCF catalog, tracking release state and layer coverage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    versionLabel: str(),
    releasedAt: ts(),
    layerCoverage: int(),
    isCurrent: bool(),
    entryCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaVerification = defineObject({
  apiName: "KotobaVerification",
  displayName: "Kotoba Verification Run",
  pluralDisplayName: "Kotoba Verification Runs",
  description: "A recorded execution of the Kotoba S-form verification pipeline against the catalog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runTimestamp: ts(),
    passed: bool(),
    testCount: int(),
    failureCount: int(),
    triggeredBy: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVendorMapping = defineObject({
  apiName: "VendorMapping",
  displayName: "Vendor PCF Mapping",
  pluralDisplayName: "Vendor PCF Mappings",
  description: "A mapping record linking an external vendor's process taxonomy to APQC PCF categories.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vendorCode: str(),
    vendorProcessCode: str(),
    vendorProcessName: str(),
    confidenceScore: dbl(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCategoryContainsProcess = defineLink({
  apiName: "categoryContainsProcess",
  one: {
    object: objPcfCategory,
    metadata: {
      apiName: "processDefinitions",
      displayName: "processDefinitions",
      pluralDisplayName: "processDefinitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessDefinition,
    metadata: {
      apiName: "parentCategory",
      displayName: "parentCategory",
      pluralDisplayName: "parentCategory",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcessCitesSource = defineLink({
  apiName: "processCitesSource",
  one: {
    object: objProcessDefinition,
    metadata: {
      apiName: "citations",
      displayName: "citations",
      pluralDisplayName: "citations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCitationRecord,
    metadata: {
      apiName: "citedProcess",
      displayName: "citedProcess",
      pluralDisplayName: "citedProcess",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogVersionIncludesCategory = defineLink({
  apiName: "catalogVersionIncludesCategory",
  one: {
    object: objCatalogVersion,
    metadata: {
      apiName: "includedCategories",
      displayName: "includedCategories",
      pluralDisplayName: "includedCategories",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPcfCategory,
    metadata: {
      apiName: "catalogVersion",
      displayName: "catalogVersion",
      pluralDisplayName: "catalogVersion",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVendorMapsToCategory = defineLink({
  apiName: "vendorMapsToCategory",
  one: {
    object: objVendorMapping,
    metadata: {
      apiName: "mappedCategories",
      displayName: "mappedCategories",
      pluralDisplayName: "mappedCategories",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPcfCategory,
    metadata: {
      apiName: "vendorMappings",
      displayName: "vendorMappings",
      pluralDisplayName: "vendorMappings",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerificationRunCoversVersion = defineLink({
  apiName: "verificationRunCoversVersion",
  one: {
    object: objKotobaVerification,
    metadata: {
      apiName: "verifiedVersions",
      displayName: "verifiedVersions",
      pluralDisplayName: "verifiedVersions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatalogVersion,
    metadata: {
      apiName: "verificationRuns",
      displayName: "verificationRuns",
      pluralDisplayName: "verificationRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPromotePcfCategory = defineCreateObjectAction({
  objectType: objPcfCategory,
  apiName: "promote-pcf-category",
  displayName: "Promote PCF Category",
  description: "Promote a category to active status and increment its level coverage in the current catalog version.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    categoryCode: reqStr(),
    categoryName: reqStr(),
    level: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCitationUrl = defineCreateObjectAction({
  objectType: objCitationRecord,
  apiName: "verify-citation-url",
  displayName: "Verify Citation URL",
  description: "Trigger a live-fetch gate against the citation's sourceUrl and update fetchVerified and verifiedAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUrl: reqStr(),
    title: reqStr(),
    publisher: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCutCatalogVersion = defineCreateObjectAction({
  objectType: objCatalogVersion,
  apiName: "cut-catalog-version",
  displayName: "Cut Catalog Version",
  description: "Snapshot the current state of all active PCF categories into a new immutable catalog version.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    versionLabel: reqStr(),
    releasedAt: reqTs(),
    layerCoverage: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunKotobaVerification = defineCreateObjectAction({
  objectType: objKotobaVerification,
  apiName: "run-kotoba-verification",
  displayName: "Run Kotoba Verification",
  description: "Execute the Kotoba S-form invariant checks against the current catalog and record results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runTimestamp: reqTs(),
    passed: reqBool(),
    testCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveVendorMapping = defineCreateObjectAction({
  objectType: objVendorMapping,
  apiName: "approve-vendor-mapping",
  displayName: "Approve Vendor Mapping",
  description: "Mark a vendor-to-APQC process mapping as reviewed and approved for inclusion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vendorCode: reqStr(),
    vendorProcessCode: reqStr(),
    vendorProcessName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
