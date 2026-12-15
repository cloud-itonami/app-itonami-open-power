export const REPO_FULL_NAME = "cloud-itonami/app-itonami-open-power" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-open-power-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.openpowerdistributiongrid" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOpenPower" as const;
export const ONTOLOGY_DISPLAY_NAME = "Open Power Distribution Grid" as const;
export const ONTOLOGY_SUMMARY = "Ontology for power distribution grid design and operations covering substations, feeders, outage management, and metering within the Itonami open-power platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "OutageEvent": "entityId",
  "MeterReading": "entityId",
  "DistributionTransformer": "entityId",
  "GridAsset": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "report-outage": {
    "objectType": "OutageEvent",
    "primaryKey": "entityId"
  },
  "define-feeder": {
    "objectType": "Feeder",
    "primaryKey": "entityId"
  },
  "record-meter-reading": {
    "objectType": "MeterReading",
    "primaryKey": "entityId"
  },
  "schedule-transformer-maintenance": {
    "objectType": "DistributionTransformer",
    "primaryKey": "entityId"
  },
  "decommission-grid-asset": {
    "objectType": "GridAsset",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
