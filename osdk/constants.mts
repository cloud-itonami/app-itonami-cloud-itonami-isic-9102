export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9102" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-910-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.museumheritageoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9102" as const;
export const ONTOLOGY_DISPLAY_NAME = "Museum Heritage Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 9102 museum and historical-site operations covering collection intake, jurisdiction assessment, incident screening, loan finalization, and deaccession workflows." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/museum-heritage-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CollectionItem": "entityId",
  "JurisdictionAssessment": "entityId",
  "IncidentScreening": "entityId",
  "LoanAgreement": "entityId",
  "DeaccessionRecord": "entityId",
  "HeritageSite": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-collection-item": {
    "objectType": "CollectionItem",
    "primaryKey": "entityId"
  },
  "submit-jurisdiction-review": {
    "objectType": "JurisdictionAssessment",
    "primaryKey": "entityId"
  },
  "screen-incident-report": {
    "objectType": "IncidentScreening",
    "primaryKey": "entityId"
  },
  "finalize-item-loan": {
    "objectType": "LoanAgreement",
    "primaryKey": "entityId"
  },
  "finalize-item-deaccession": {
    "objectType": "DeaccessionRecord",
    "primaryKey": "entityId"
  },
  "update-heritage-site-status": {
    "objectType": "HeritageSite",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
