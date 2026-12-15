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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-9411-fra-medef under ADR-2608130100 and ADR-0093.",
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

export const objAssociationRule = defineObject({
  apiName: "AssociationRule",
  displayName: "Industry Association Rule",
  pluralDisplayName: "Industry Association Rules",
  description: "A self-regulatory rule or code of conduct published by MEDEF for member enterprises.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    urlProvenance: str(),
    isVerified: bool(),
    lastUpdated: ts(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHistoricalFact = defineObject({
  apiName: "HistoricalFact",
  displayName: "Historical Fact Entry",
  pluralDisplayName: "Historical Fact Entrys",
  description: "A verified or corroborated historical fact about MEDEF's formation, evolution, or milestones.",
  primaryKeyPropertyApiName: "factId",
  titlePropertyApiName: "factId",
  implementsInterfaces: interfaceMapping,
  properties: {
    factId: str(),
    factDescription: str(),
    eventYear: int(),
    sourceUrl: str(),
    provenanceLabel: str(),
    isCorroborated: bool(),
    constitutionId: str(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssociationConstitution = defineObject({
  apiName: "AssociationConstitution",
  displayName: "Association Constitution",
  pluralDisplayName: "Association Constitutions",
  description: "The constitutional document or charter of MEDEF governing internal governance and member obligations.",
  primaryKeyPropertyApiName: "constitutionId",
  titlePropertyApiName: "constitutionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    constitutionId: str(),
    constitutionTitle: str(),
    seatLocation: str(),
    durationYears: int(),
    duesStructure: str(),
    compositionDescription: str(),
    urlProvenance: str(),
    memberId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberEnterprise = defineObject({
  apiName: "MemberEnterprise",
  displayName: "Member Enterprise",
  pluralDisplayName: "Member Enterprises",
  description: "An enterprise or organization that is a member of MEDEF under ISIC 9411 classification.",
  primaryKeyPropertyApiName: "memberId",
  titlePropertyApiName: "memberId",
  implementsInterfaces: interfaceMapping,
  properties: {
    memberId: str(),
    memberName: str(),
    isicCode: str(),
    membershipTier: str(),
    joinDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernor = defineObject({
  apiName: "ComplianceGovernor",
  displayName: "Compliance Governor",
  pluralDisplayName: "Compliance Governors",
  description: "The governance entity responsible for auditing and enforcing association compliance rules.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governorName: str(),
    governorScope: str(),
    auditFrequency: int(),
    lastAuditDate: ts(),
    isAutomated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCatalogEntry = defineObject({
  apiName: "CatalogEntry",
  displayName: "Catalog Entry",
  pluralDisplayName: "Catalog Entrys",
  description: "A single entry in the MEDEF industry rule/history catalog with provenance and cross-referencing metadata.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    entryType: str(),
    catalogTick: int(),
    iso3166Code: str(),
    isicCode: str(),
    provenanceQuality: str(),
    lastModified: ts(),
    ruleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGovernsRule = defineLink({
  apiName: "governsRule",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "governedRules",
      displayName: "governedRules",
      pluralDisplayName: "governedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssociationRule,
    metadata: {
      apiName: "governingEntity",
      displayName: "governingEntity",
      pluralDisplayName: "governingEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkContainsHistoricalFact = defineLink({
  apiName: "containsHistoricalFact",
  one: {
    object: objAssociationConstitution,
    metadata: {
      apiName: "historicalFacts",
      displayName: "historicalFacts",
      pluralDisplayName: "historicalFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHistoricalFact,
    metadata: {
      apiName: "constitutionRecord",
      displayName: "constitutionRecord",
      pluralDisplayName: "constitutionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "constitutionId",
});

export const linkMemberOfAssociation = defineLink({
  apiName: "memberOfAssociation",
  one: {
    object: objMemberEnterprise,
    metadata: {
      apiName: "memberEnterprises",
      displayName: "memberEnterprises",
      pluralDisplayName: "memberEnterprises",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssociationConstitution,
    metadata: {
      apiName: "constitutionRecord",
      displayName: "constitutionRecord",
      pluralDisplayName: "constitutionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "memberId",
});

export const linkCatalogsEntry = defineLink({
  apiName: "catalogsEntry",
  one: {
    object: objAssociationRule,
    metadata: {
      apiName: "catalogEntries",
      displayName: "catalogEntries",
      pluralDisplayName: "catalogEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatalogEntry,
    metadata: {
      apiName: "ruleRecord",
      displayName: "ruleRecord",
      pluralDisplayName: "ruleRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const linkReferencesHistoricalFact = defineLink({
  apiName: "referencesHistoricalFact",
  one: {
    object: objCatalogEntry,
    metadata: {
      apiName: "referencedFacts",
      displayName: "referencedFacts",
      pluralDisplayName: "referencedFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHistoricalFact,
    metadata: {
      apiName: "catalogEntryRecord",
      displayName: "catalogEntryRecord",
      pluralDisplayName: "catalogEntryRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const actionVerifyRuleProvenance = defineCreateObjectAction({
  objectType: objAssociationRule,
  apiName: "verify-rule-provenance",
  displayName: "Verify Rule Provenance",
  description: "Marks a rule entry as individually verified against official MEDEF sources and updates the provenance label.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    urlProvenance: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMemberEnterprise = defineCreateObjectAction({
  objectType: objMemberEnterprise,
  apiName: "register-member-enterprise",
  displayName: "Register Member Enterprise",
  description: "Adds a new member enterprise to the MEDEF catalog with ISIC 9411 classification and membership tier.",
  status: "active",
  parameterConfiguration: {
    memberId: reqStr(),
    memberName: reqStr(),
    isicCode: reqStr(),
    membershipTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordHistoricalFact = defineCreateObjectAction({
  objectType: objHistoricalFact,
  apiName: "record-historical-fact",
  displayName: "Record Historical Fact",
  description: "Adds a new historical fact entry with source URL and provenance quality label to the constitution record.",
  status: "active",
  parameterConfiguration: {
    factId: reqStr(),
    factDescription: reqStr(),
    eventYear: reqInt(),
    sourceUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleComplianceAudit = defineCreateObjectAction({
  objectType: objComplianceGovernor,
  apiName: "schedule-compliance-audit",
  displayName: "Schedule Compliance Audit",
  description: "Updates the last audit date and triggers a new audit cycle for the compliance governor.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    governorName: reqStr(),
    governorScope: reqStr(),
    auditFrequency: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteCatalogEntry = defineCreateObjectAction({
  objectType: objCatalogEntry,
  apiName: "promote-catalog-entry",
  displayName: "Promote Catalog Entry",
  description: "Upgrades the provenance quality tier of a catalog entry after cross-referencing with additional sources.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    entryType: reqStr(),
    catalogTick: reqInt(),
    iso3166Code: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
