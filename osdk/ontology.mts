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
  description: "Common governed interface for cloud-itonami/app-itonami-open-power under ADR-2608130100 and ADR-0093.",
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

export const objSubstation = defineObject({
  apiName: "Substation",
  displayName: "Substation",
  pluralDisplayName: "Substations",
  description: "A physical substation node in the distribution grid that transforms and distributes power to downstream feeders.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    substationCode: str(),
    capacityKva: dbl(),
    voltageLevelKv: dbl(),
    commissionDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFeeder = defineObject({
  apiName: "Feeder",
  displayName: "Feeder",
  pluralDisplayName: "Feeders",
  description: "A distribution feeder line that delivers power from a substation to downstream loads.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    feederCode: str(),
    lengthKm: dbl(),
    maxLoadAmps: dbl(),
    lastInspectionDate: ts(),
    isUnderMaintenance: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOutageEvent = defineObject({
  apiName: "OutageEvent",
  displayName: "Outage Event",
  pluralDisplayName: "Outage Events",
  description: "A recorded power outage event affecting one or more feeders or substations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    outageClassification: str(),
    startTimestamp: ts(),
    endTimestamp: ts(),
    affectedCustomersCount: int(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeterReading = defineObject({
  apiName: "MeterReading",
  displayName: "Meter Reading",
  pluralDisplayName: "Meter Readings",
  description: "A recorded meter reading from a distribution transformer or customer meter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    meterSerial: str(),
    kwhConsumed: dbl(),
    readingTimestamp: ts(),
    readingQuality: str(),
    isEstimated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDistributionTransformer = defineObject({
  apiName: "DistributionTransformer",
  displayName: "Distribution Transformer",
  pluralDisplayName: "Distribution Transformers",
  description: "A distribution transformer that steps down voltage from medium to low voltage for customer supply.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    transformerCode: str(),
    capacityKva: dbl(),
    oilTemperatureCelsius: dbl(),
    lastMaintenanceDate: ts(),
    isFaulty: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGridAsset = defineObject({
  apiName: "GridAsset",
  displayName: "Grid Asset",
  pluralDisplayName: "Grid Assets",
  description: "A generic grid asset record used for inventory tracking across substations, feeders, and transformers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetTag: str(),
    installDate: ts(),
    decommissionDate: ts(),
    conditionScore: int(),
    isInService: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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

export const linkFeederOutageEvent = defineLink({
  apiName: "feederOutageEvent",
  one: {
    object: objFeeder,
    metadata: {
      apiName: "outageRecords",
      displayName: "outageRecords",
      pluralDisplayName: "outageRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOutageEvent,
    metadata: {
      apiName: "parentFeeder",
      displayName: "parentFeeder",
      pluralDisplayName: "parentFeeder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFeederMeterReading = defineLink({
  apiName: "feederMeterReading",
  one: {
    object: objFeeder,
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
      apiName: "parentFeeder",
      displayName: "parentFeeder",
      pluralDisplayName: "parentFeeder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSubstationDistributionTransformer = defineLink({
  apiName: "substationDistributionTransformer",
  one: {
    object: objSubstation,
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
      apiName: "parentSubstation",
      displayName: "parentSubstation",
      pluralDisplayName: "parentSubstation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGridAssetSubstation = defineLink({
  apiName: "gridAssetSubstation",
  one: {
    object: objGridAsset,
    metadata: {
      apiName: "substationRecords",
      displayName: "substationRecords",
      pluralDisplayName: "substationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubstation,
    metadata: {
      apiName: "parentGridAsset",
      displayName: "parentGridAsset",
      pluralDisplayName: "parentGridAsset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionReportOutage = defineCreateObjectAction({
  objectType: objOutageEvent,
  apiName: "report-outage",
  displayName: "Report Outage",
  description: "Creates a new outage event record and classifies it according to the DMN outage-class decision table.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    outageClassification: reqStr(),
    startTimestamp: reqTs(),
    endTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDefineFeeder = defineCreateObjectAction({
  objectType: objFeeder,
  apiName: "define-feeder",
  displayName: "Define Feeder",
  description: "Registers a new feeder line in the distribution grid and associates it with a parent substation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    feederCode: reqStr(),
    lengthKm: reqDbl(),
    maxLoadAmps: reqDbl(),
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
  description: "Logs a new meter reading against a feeder and validates the reading quality classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    meterSerial: reqStr(),
    kwhConsumed: reqDbl(),
    readingTimestamp: reqTs(),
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
  description: "Updates the maintenance date on a distribution transformer and flags maintenance status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    transformerCode: reqStr(),
    capacityKva: reqDbl(),
    oilTemperatureCelsius: reqDbl(),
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
  description: "Marks a grid asset as decommissioned and records the decommission date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetTag: reqStr(),
    installDate: reqTs(),
    decommissionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
