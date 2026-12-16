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

export const objSubstation = defineObject({
  apiName: "Substation",
  displayName: "Substation",
  pluralDisplayName: "Substations",
  description: "A physical substation in the distribution grid that houses transformers and serves as a node connecting upstream transmission to downstream feeders.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    name: str(),
    voltageLevelKv: dbl(),
    capacityMva: dbl(),
    commissionDate: ts(),
    isOperational: bool(),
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

export const objFeeder = defineObject({
  apiName: "Feeder",
  displayName: "Feeder",
  pluralDisplayName: "Feeders",
  description: "A distribution feeder that branches from a substation and delivers power to downstream grid assets and consumers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    name: str(),
    feederType: str(),
    lengthKm: dbl(),
    maxLoadAmps: dbl(),
    lastInspectionDate: ts(),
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

export const objDistributionTransformer = defineObject({
  apiName: "DistributionTransformer",
  displayName: "Distribution Transformer",
  pluralDisplayName: "Distribution Transformers",
  description: "A distribution transformer that steps down voltage from medium to low voltage for consumer delivery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    name: str(),
    ratedCapacityKva: dbl(),
    primaryVoltageKv: dbl(),
    secondaryVoltageV: dbl(),
    oilTemperatureCelsius: dbl(),
    isDecommissioned: bool(),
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

export const objGridAsset = defineObject({
  apiName: "GridAsset",
  displayName: "Grid Asset",
  pluralDisplayName: "Grid Assets",
  description: "A generic grid asset such as a circuit breaker, switch, pole, or cable segment within the distribution network.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetType: str(),
    installDate: ts(),
    lastMaintenanceDate: ts(),
    isCritical: bool(),
    geographicLat: dbl(),
    geographicLon: dbl(),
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

export const objMeterReading = defineObject({
  apiName: "MeterReading",
  displayName: "Meter Reading",
  pluralDisplayName: "Meter Readings",
  description: "A recorded meter reading capturing energy consumption data at a specific point in time for billing and load analysis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    readingValueKwh: dbl(),
    readingTimestamp: ts(),
    meterId: str(),
    isEstimated: bool(),
    qualityFlag: str(),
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

export const objOutageEvent = defineObject({
  apiName: "OutageEvent",
  displayName: "Outage Event",
  pluralDisplayName: "Outage Events",
  description: "A recorded power outage event tracking the occurrence, scope, and resolution of a distribution grid interruption.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    outageStartTime: ts(),
    outageEndTime: ts(),
    affectedCustomersCount: int(),
    durationMinutes: int(),
    severity: str(),
    isResolved: bool(),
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

export const linkSubstationFeeder = defineLink({
  apiName: "substationFeeder",
  one: {
    object: objSubstation,
    metadata: {
      apiName: "feederRecords",
      displayName: "feederRecords",
      pluralDisplayName: "feederRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFeeder,
    metadata: {
      apiName: "parentSubstation",
      displayName: "parentSubstation",
      pluralDisplayName: "parentSubstation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFeederDistributionTransformer = defineLink({
  apiName: "feederDistributionTransformer",
  one: {
    object: objFeeder,
    metadata: {
      apiName: "transformerRecords",
      displayName: "transformerRecords",
      pluralDisplayName: "transformerRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDistributionTransformer,
    metadata: {
      apiName: "parentFeeder",
      displayName: "parentFeeder",
      pluralDisplayName: "parentFeeder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDistributionTransformerMeterReading = defineLink({
  apiName: "distributionTransformerMeterReading",
  one: {
    object: objDistributionTransformer,
    metadata: {
      apiName: "meterReadingRecords",
      displayName: "meterReadingRecords",
      pluralDisplayName: "meterReadingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeterReading,
    metadata: {
      apiName: "parentTransformer",
      displayName: "parentTransformer",
      pluralDisplayName: "parentTransformer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGridAssetOutageEvent = defineLink({
  apiName: "gridAssetOutageEvent",
  one: {
    object: objGridAsset,
    metadata: {
      apiName: "outageEventRecords",
      displayName: "outageEventRecords",
      pluralDisplayName: "outageEventRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOutageEvent,
    metadata: {
      apiName: "parentGridAsset",
      displayName: "parentGridAsset",
      pluralDisplayName: "parentGridAsset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSubstationGridAsset = defineLink({
  apiName: "substationGridAsset",
  one: {
    object: objSubstation,
    metadata: {
      apiName: "gridAssetRecords",
      displayName: "gridAssetRecords",
      pluralDisplayName: "gridAssetRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGridAsset,
    metadata: {
      apiName: "parentSubstation",
      displayName: "parentSubstation",
      pluralDisplayName: "parentSubstation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "openPowerDistributionGridToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "openPowerDistributionGridGovernedRecords",
      displayName: "openPowerDistributionGridGovernedRecords",
      pluralDisplayName: "openPowerDistributionGridGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubstation,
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
  apiName: "openPowerDistributionGridToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "openPowerDistributionGridDomainItems",
      displayName: "openPowerDistributionGridDomainItems",
      pluralDisplayName: "openPowerDistributionGridDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubstation,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionDefineFeeder = defineCreateObjectAction({
  objectType: objFeeder,
  apiName: "define-feeder",
  displayName: "Define Feeder",
  description: "Create and register a new distribution feeder linked to a parent substation, validating voltage and capacity parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    name: reqStr(),
    feederType: reqStr(),
    lengthKm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReportOutage = defineCreateObjectAction({
  objectType: objOutageEvent,
  apiName: "report-outage",
  displayName: "Report Outage",
  description: "Record a new outage event with start time, severity classification, and affected asset references.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    outageStartTime: reqTs(),
    outageEndTime: reqTs(),
    affectedCustomersCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordMeterReading = defineCreateObjectAction({
  objectType: objMeterReading,
  apiName: "record-meter-reading",
  displayName: "Record Meter Reading",
  description: "Log a new meter reading against a distribution transformer, validating reading value and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    readingValueKwh: reqDbl(),
    readingTimestamp: reqTs(),
    meterId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDecommissionGridAsset = defineCreateObjectAction({
  objectType: objGridAsset,
  apiName: "decommission-grid-asset",
  displayName: "Decommission Grid Asset",
  description: "Mark a grid asset as decommissioned, updating its operational status and recording the decommission date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetType: reqStr(),
    installDate: reqTs(),
    lastMaintenanceDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleTransformerMaintenance = defineCreateObjectAction({
  objectType: objDistributionTransformer,
  apiName: "schedule-transformer-maintenance",
  displayName: "Schedule Transformer Maintenance",
  description: "Schedule preventive maintenance for a distribution transformer based on oil temperature and load history.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    name: reqStr(),
    ratedCapacityKva: reqDbl(),
    primaryVoltageKv: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
