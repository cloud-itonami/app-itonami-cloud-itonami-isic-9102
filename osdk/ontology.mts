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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9102 under ADR-2608130100 and ADR-0093.",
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

export const objCollectionItem = defineObject({
  apiName: "CollectionItem",
  displayName: "Collection Item",
  pluralDisplayName: "Collection Items",
  description: "A physical or digital artifact held in the museum's permanent or temporary collection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    catalogNumber: str(),
    itemTitle: str(),
    acquisitionDate: ts(),
    provenanceSummary: str(),
    conditionGrade: str(),
    estimatedValue: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionAssessment = defineObject({
  apiName: "JurisdictionAssessment",
  displayName: "Jurisdiction Assessment",
  pluralDisplayName: "Jurisdiction Assessments",
  description: "Evaluation of legal and regulatory authority over a historical site or collection item under national and local heritage law.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentDate: ts(),
    regulatoryBody: str(),
    jurisdictionScope: str(),
    complianceStatus: str(),
    reviewerNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIncidentScreening = defineObject({
  apiName: "IncidentScreening",
  displayName: "Incident Screening",
  pluralDisplayName: "Incident Screenings",
  description: "Record of a security, conservation, or regulatory incident affecting a collection item or heritage site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    incidentDate: ts(),
    incidentType: str(),
    severityLevel: int(),
    screeningStatus: str(),
    screeningOfficer: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLoanAgreement = defineObject({
  apiName: "LoanAgreement",
  displayName: "Loan Agreement",
  pluralDisplayName: "Loan Agreements",
  description: "Formal agreement governing the temporary transfer of a collection item to an external institution or venue.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    loanStartDate: ts(),
    loanEndDate: ts(),
    receivingInstitution: str(),
    insuranceCoverage: dbl(),
    finalizationStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeaccessionRecord = defineObject({
  apiName: "DeaccessionRecord",
  displayName: "Deaccession Record",
  pluralDisplayName: "Deaccession Records",
  description: "Official record of a collection item being permanently removed from the museum's holdings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deaccessionDate: ts(),
    disposalMethod: str(),
    proceedsAmount: dbl(),
    boardApprovalDate: ts(),
    finalizationStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHeritageSite = defineObject({
  apiName: "HeritageSite",
  displayName: "Heritage Site",
  pluralDisplayName: "Heritage Sites",
  description: "A physical location or building recognized as having historical, cultural, or architectural significance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteName: str(),
    locationCoordinates: str(),
    designationYear: int(),
    operatingStatus: str(),
    visitorCapacity: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkItemHasJurisdictionAssessment = defineLink({
  apiName: "itemHasJurisdictionAssessment",
  one: {
    object: objCollectionItem,
    metadata: {
      apiName: "jurisdictionAssessments",
      displayName: "jurisdictionAssessments",
      pluralDisplayName: "jurisdictionAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionAssessment,
    metadata: {
      apiName: "assessedItem",
      displayName: "assessedItem",
      pluralDisplayName: "assessedItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkItemHasIncidentScreening = defineLink({
  apiName: "itemHasIncidentScreening",
  one: {
    object: objCollectionItem,
    metadata: {
      apiName: "incidentScreenings",
      displayName: "incidentScreenings",
      pluralDisplayName: "incidentScreenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIncidentScreening,
    metadata: {
      apiName: "screenedItem",
      displayName: "screenedItem",
      pluralDisplayName: "screenedItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkItemSubjectToLoan = defineLink({
  apiName: "itemSubjectToLoan",
  one: {
    object: objCollectionItem,
    metadata: {
      apiName: "loanAgreements",
      displayName: "loanAgreements",
      pluralDisplayName: "loanAgreements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLoanAgreement,
    metadata: {
      apiName: "loanedItem",
      displayName: "loanedItem",
      pluralDisplayName: "loanedItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkItemSubjectToDeaccession = defineLink({
  apiName: "itemSubjectToDeaccession",
  one: {
    object: objCollectionItem,
    metadata: {
      apiName: "deaccessionRecords",
      displayName: "deaccessionRecords",
      pluralDisplayName: "deaccessionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeaccessionRecord,
    metadata: {
      apiName: "deaccessionedItem",
      displayName: "deaccessionedItem",
      pluralDisplayName: "deaccessionedItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteContainsCollectionItem = defineLink({
  apiName: "siteContainsCollectionItem",
  one: {
    object: objHeritageSite,
    metadata: {
      apiName: "collectionItems",
      displayName: "collectionItems",
      pluralDisplayName: "collectionItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionItem,
    metadata: {
      apiName: "hostingSite",
      displayName: "hostingSite",
      pluralDisplayName: "hostingSite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCollectionItem = defineCreateObjectAction({
  objectType: objCollectionItem,
  apiName: "register-collection-item",
  displayName: "Register Collection Item",
  description: "Creates a new collection item record with catalog number, provenance summary, and initial condition grade upon physical intake.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    catalogNumber: reqStr(),
    itemTitle: reqStr(),
    acquisitionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitJurisdictionReview = defineCreateObjectAction({
  objectType: objJurisdictionAssessment,
  apiName: "submit-jurisdiction-review",
  displayName: "Submit Jurisdiction Review",
  description: "Initiates a jurisdiction assessment for a collection item or heritage site, routing to the appropriate regulatory body for evaluation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentDate: reqTs(),
    regulatoryBody: reqStr(),
    jurisdictionScope: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenIncidentReport = defineCreateObjectAction({
  objectType: objIncidentScreening,
  apiName: "screen-incident-report",
  displayName: "Screen Incident Report",
  description: "Logs a new incident against a collection item or site and triggers the screening workflow with severity classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    incidentDate: reqTs(),
    incidentType: reqStr(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeItemLoan = defineCreateObjectAction({
  objectType: objLoanAgreement,
  apiName: "finalize-item-loan",
  displayName: "Finalize Item Loan",
  description: "Completes the loan finalization process by verifying item return condition, updating insurance status, and closing the agreement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    loanStartDate: reqTs(),
    loanEndDate: reqTs(),
    receivingInstitution: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeItemDeaccession = defineCreateObjectAction({
  objectType: objDeaccessionRecord,
  apiName: "finalize-item-deaccession",
  displayName: "Finalize Item Deaccession",
  description: "Executes the final deaccession step after board approval, updating the item's deaccessioned flag and recording disposal outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deaccessionDate: reqTs(),
    disposalMethod: reqStr(),
    proceedsAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateHeritageSiteStatus = defineCreateObjectAction({
  objectType: objHeritageSite,
  apiName: "update-heritage-site-status",
  displayName: "Update Heritage Site Status",
  description: "Changes the operational status of a heritage site, such as opening for public access or closing for restoration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteName: reqStr(),
    locationCoordinates: reqStr(),
    designationYear: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
