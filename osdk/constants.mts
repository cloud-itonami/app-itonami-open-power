export const REPO_FULL_NAME = "cloud-itonami/app-itonami-open-power" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-open-power-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.openpowerdistributiongrid" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOpenPower" as const;
export const ONTOLOGY_DISPLAY_NAME = "Open Power Distribution Grid" as const;
export const ONTOLOGY_SUMMARY = "Ontology for power distribution grid design and operations covering substations, feeders, transformers, grid assets, meter readings, and outage events." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "openPowerDistributionGridToRepositoryAnchor",
    "fromObject": "Substation",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "openPowerDistributionGridToCanonicalParent",
    "fromObject": "Substation",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/open-power-distribution-grid-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Substation": "entityId",
  "Feeder": "entityId",
  "DistributionTransformer": "entityId",
  "GridAsset": "entityId",
  "MeterReading": "entityId",
  "OutageEvent": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "define-feeder": {
    "objectType": "Feeder",
    "primaryKey": "entityId"
  },
  "report-outage": {
    "objectType": "OutageEvent",
    "primaryKey": "entityId"
  },
  "record-meter-reading": {
    "objectType": "MeterReading",
    "primaryKey": "entityId"
  },
  "decommission-grid-asset": {
    "objectType": "GridAsset",
    "primaryKey": "entityId"
  },
  "schedule-transformer-maintenance": {
    "objectType": "DistributionTransformer",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
