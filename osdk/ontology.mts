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

export const objPcfCategory = defineObject({
  apiName: "PcfCategory",
  displayName: "PCF Category",
  pluralDisplayName: "PCF Categorys",
  description: "A top-level or nested category within the APQC Process Classification Framework hierarchy.",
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

export const objProcessDefinition = defineObject({
  apiName: "ProcessDefinition",
  displayName: "Process Definition",
  pluralDisplayName: "Process Definitions",
  description: "A leaf-level process entry within the PCF, describing a specific business process at a given level.",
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
    lastModifiedAt: ts(),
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

export const objCitationRecord = defineObject({
  apiName: "CitationRecord",
  displayName: "Citation Record",
  pluralDisplayName: "Citation Records",
  description: "A bibliographic citation backing a PCF entry, with a URL that must pass live-fetch verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    citationUrl: str(),
    sourceTitle: str(),
    sourceAuthor: str(),
    isVerified: bool(),
    verifiedAt: ts(),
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

export const objVendorMapping = defineObject({
  apiName: "VendorMapping",
  displayName: "Vendor Mapping",
  pluralDisplayName: "Vendor Mappings",
  description: "A mapping between an APQC PCF process and a vendor-specific process identifier.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vendorCode: str(),
    vendorProcessId: str(),
    confidenceScore: dbl(),
    isApproved: bool(),
    approvedAt: ts(),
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

export const objCatalogVersion = defineObject({
  apiName: "CatalogVersion",
  displayName: "Catalog Version",
  pluralDisplayName: "Catalog Versions",
  description: "An immutable snapshot of the PCF catalog at a given release point.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    versionLabel: str(),
    cutAt: ts(),
    entryCount: int(),
    isCurrent: bool(),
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

export const objKotobaVerification = defineObject({
  apiName: "KotobaVerification",
  displayName: "Kotoba Verification",
  pluralDisplayName: "Kotoba Verifications",
  description: "A Kotoba S-form verification run against the PCF catalog, producing pass/fail results.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runTimestamp: ts(),
    passed: bool(),
    checksRun: int(),
    checksFailed: int(),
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

export const linkProcessDefinitionBelongsToCategory = defineLink({
  apiName: "processDefinitionBelongsToCategory",
  one: {
    object: objProcessDefinition,
    metadata: {
      apiName: "processDefinitions",
      displayName: "processDefinitions",
      pluralDisplayName: "processDefinitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPcfCategory,
    metadata: {
      apiName: "parentCategory",
      displayName: "parentCategory",
      pluralDisplayName: "parentCategory",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCitationSupportsProcess = defineLink({
  apiName: "citationSupportsProcess",
  one: {
    object: objCitationRecord,
    metadata: {
      apiName: "supportingCitations",
      displayName: "supportingCitations",
      pluralDisplayName: "supportingCitations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessDefinition,
    metadata: {
      apiName: "supportedProcess",
      displayName: "supportedProcess",
      pluralDisplayName: "supportedProcess",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVendorMappingTargetsProcess = defineLink({
  apiName: "vendorMappingTargetsProcess",
  one: {
    object: objVendorMapping,
    metadata: {
      apiName: "vendorMappings",
      displayName: "vendorMappings",
      pluralDisplayName: "vendorMappings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessDefinition,
    metadata: {
      apiName: "mappedProcess",
      displayName: "mappedProcess",
      pluralDisplayName: "mappedProcess",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogVersionCoversCategory = defineLink({
  apiName: "catalogVersionCoversCategory",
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
      apiName: "containingVersion",
      displayName: "containingVersion",
      pluralDisplayName: "containingVersion",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKotobaVerificationValidatesVersion = defineLink({
  apiName: "kotobaVerificationValidatesVersion",
  one: {
    object: objKotobaVerification,
    metadata: {
      apiName: "verificationRuns",
      displayName: "verificationRuns",
      pluralDisplayName: "verificationRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatalogVersion,
    metadata: {
      apiName: "validatedVersion",
      displayName: "validatedVersion",
      pluralDisplayName: "validatedVersion",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "apqcPcfCatalogToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "apqcPcfCatalogGovernedRecords",
      displayName: "apqcPcfCatalogGovernedRecords",
      pluralDisplayName: "apqcPcfCatalogGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPcfCategory,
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
  apiName: "apqcPcfCatalogToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "apqcPcfCatalogDomainItems",
      displayName: "apqcPcfCatalogDomainItems",
      pluralDisplayName: "apqcPcfCatalogDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPcfCategory,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionApproveVendorMapping = defineCreateObjectAction({
  objectType: objVendorMapping,
  apiName: "approve-vendor-mapping",
  displayName: "Approve Vendor Mapping",
  description: "Marks a vendor mapping as approved, setting isApproved to true and recording the approval timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vendorCode: reqStr(),
    vendorProcessId: reqStr(),
    confidenceScore: reqDbl(),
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
  description: "Creates a new immutable catalog version snapshot, capturing the current state of all active categories and processes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    versionLabel: reqStr(),
    cutAt: reqTs(),
    entryCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromotePcfCategory = defineCreateObjectAction({
  objectType: objPcfCategory,
  apiName: "promote-pcf-category",
  displayName: "Promote PCF Category",
  description: "Promotes a category to the next level in the PCF hierarchy, updating its level property and reassigning child processes.",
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

export const actionRunKotobaVerification = defineCreateObjectAction({
  objectType: objKotobaVerification,
  apiName: "run-kotoba-verification",
  displayName: "Run Kotoba Verification",
  description: "Triggers a Kotoba S-form verification run against the current catalog version, producing a new KotobaVerification record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runTimestamp: reqTs(),
    passed: reqBool(),
    checksRun: reqInt(),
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
  description: "Performs a live HTTP fetch against the citation URL and updates isVerified and verifiedAt accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    citationUrl: reqStr(),
    sourceTitle: reqStr(),
    sourceAuthor: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
