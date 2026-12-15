export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-9411-fra-medef" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-94-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.medefindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc9411FraMe" as const;
export const ONTOLOGY_DISPLAY_NAME = "MEDEF Industry Association Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking MEDEF (Mouvement des entreprises de France) industry self-regulatory rules, historical facts, and compliance governance under ISIC 9411." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/medef-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AssociationRule": "ruleId",
  "HistoricalFact": "factId",
  "AssociationConstitution": "constitutionId",
  "MemberEnterprise": "memberId",
  "ComplianceGovernor": "governorId",
  "CatalogEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "verify-rule-provenance": {
    "objectType": "AssociationRule",
    "primaryKey": "ruleId"
  },
  "register-member-enterprise": {
    "objectType": "MemberEnterprise",
    "primaryKey": "memberId"
  },
  "record-historical-fact": {
    "objectType": "HistoricalFact",
    "primaryKey": "factId"
  },
  "schedule-compliance-audit": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "governorId"
  },
  "promote-catalog-entry": {
    "objectType": "CatalogEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
