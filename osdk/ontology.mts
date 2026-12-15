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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-3530 under ADR-2608130100 and ADR-0093.",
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

export const objThermalSupplyAccount = defineObject({
  apiName: "ThermalSupplyAccount",
  displayName: "Thermal Supply Account",
  pluralDisplayName: "Thermal Supply Accounts",
  description: "A customer account for steam or chilled-water distribution service under ISIC 3530, tracking intake status, service class, and critical-infrastructure designation.",
  primaryKeyPropertyApiName: "accountId",
  titlePropertyApiName: "accountId",
  implementsInterfaces: interfaceMapping,
  properties: {
    accountId: str(),
    accountName: str(),
    serviceClass: str(),
    isCriticalInfrastructure: bool(),
    intakeDate: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeterVerificationRecord = defineObject({
  apiName: "MeterVerificationRecord",
  displayName: "Meter Verification Record",
  pluralDisplayName: "Meter Verification Records",
  description: "A record of meter inspection, calibration, and accuracy verification for a thermal supply point.",
  primaryKeyPropertyApiName: "verificationId",
  titlePropertyApiName: "verificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    verificationId: str(),
    meterSerial: str(),
    verificationDate: ts(),
    accuracyPercent: dbl(),
    passed: bool(),
    nextVerificationDue: ts(),
    accountId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objThermalProvisioningOrder = defineObject({
  apiName: "ThermalProvisioningOrder",
  displayName: "Thermal Provisioning Order",
  pluralDisplayName: "Thermal Provisioning Orders",
  description: "An order to provision steam or chilled-water supply to a thermal supply account, including volume, pressure, and duration parameters.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    requestedVolumeM3: dbl(),
    requestedPressureBar: dbl(),
    provisioningDate: ts(),
    dispatched: bool(),
    safetyReviewRequired: bool(),
    accountId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objThermalSuspensionRecord = defineObject({
  apiName: "ThermalSuspensionRecord",
  displayName: "Thermal Suspension Record",
  pluralDisplayName: "Thermal Suspension Records",
  description: "A record of thermal supply suspension or disconnection, including safety gate evaluation and life-support clearance checks.",
  primaryKeyPropertyApiName: "suspensionId",
  titlePropertyApiName: "suspensionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    suspensionId: str(),
    suspensionReason: str(),
    lifeSupportClearance: bool(),
    suspensionDate: ts(),
    reconnectionEligible: bool(),
    safetyGatePassed: bool(),
    accountId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objThermalTelemetryReading = defineObject({
  apiName: "ThermalTelemetryReading",
  displayName: "Thermal Telemetry Reading",
  pluralDisplayName: "Thermal Telemetry Readings",
  description: "A telemetry data point recording temperature, pressure, flow rate, or heat-recovery metrics from the distribution network.",
  primaryKeyPropertyApiName: "readingId",
  titlePropertyApiName: "readingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    readingId: str(),
    sensorId: str(),
    temperatureCelsius: dbl(),
    pressureBar: dbl(),
    flowRateM3PerHour: dbl(),
    readingTimestamp: ts(),
    orderId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyGateEvaluation = defineObject({
  apiName: "SafetyGateEvaluation",
  displayName: "Safety Gate Evaluation",
  pluralDisplayName: "Safety Gate Evaluations",
  description: "An evaluation record for hard safety gates that prevent disconnection of critical infrastructure, including life-support and emergency-service checks.",
  primaryKeyPropertyApiName: "evaluationId",
  titlePropertyApiName: "evaluationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    evaluationId: str(),
    gateType: str(),
    evaluationResult: bool(),
    evaluatorId: str(),
    evaluationTimestamp: ts(),
    overrideAuthorized: bool(),
    suspensionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAccountHasMeterVerification = defineLink({
  apiName: "accountHasMeterVerification",
  one: {
    object: objThermalSupplyAccount,
    metadata: {
      apiName: "meterVerifications",
      displayName: "meterVerifications",
      pluralDisplayName: "meterVerifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeterVerificationRecord,
    metadata: {
      apiName: "account",
      displayName: "account",
      pluralDisplayName: "account",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "accountId",
});

export const linkAccountHasProvisioningOrder = defineLink({
  apiName: "accountHasProvisioningOrder",
  one: {
    object: objThermalSupplyAccount,
    metadata: {
      apiName: "provisioningOrders",
      displayName: "provisioningOrders",
      pluralDisplayName: "provisioningOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThermalProvisioningOrder,
    metadata: {
      apiName: "account",
      displayName: "account",
      pluralDisplayName: "account",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "accountId",
});

export const linkAccountHasSuspensionRecord = defineLink({
  apiName: "accountHasSuspensionRecord",
  one: {
    object: objThermalSupplyAccount,
    metadata: {
      apiName: "suspensionRecords",
      displayName: "suspensionRecords",
      pluralDisplayName: "suspensionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThermalSuspensionRecord,
    metadata: {
      apiName: "account",
      displayName: "account",
      pluralDisplayName: "account",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "accountId",
});

export const linkProvisioningOrderGeneratesTelemetry = defineLink({
  apiName: "provisioningOrderGeneratesTelemetry",
  one: {
    object: objThermalProvisioningOrder,
    metadata: {
      apiName: "telemetryReadings",
      displayName: "telemetryReadings",
      pluralDisplayName: "telemetryReadings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThermalTelemetryReading,
    metadata: {
      apiName: "provisioningOrder",
      displayName: "provisioningOrder",
      pluralDisplayName: "provisioningOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "orderId",
});

export const linkSuspensionRequiresSafetyEvaluation = defineLink({
  apiName: "suspensionRequiresSafetyEvaluation",
  one: {
    object: objThermalSuspensionRecord,
    metadata: {
      apiName: "safetyEvaluations",
      displayName: "safetyEvaluations",
      pluralDisplayName: "safetyEvaluations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyGateEvaluation,
    metadata: {
      apiName: "suspensionRecord",
      displayName: "suspensionRecord",
      pluralDisplayName: "suspensionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "suspensionId",
});

export const actionRegisterThermalSupplyAccount = defineCreateObjectAction({
  objectType: objThermalSupplyAccount,
  apiName: "register-thermal-supply-account",
  displayName: "Register Thermal Supply Account",
  description: "Create a new thermal supply account for a customer, setting service class and critical-infrastructure designation.",
  status: "active",
  parameterConfiguration: {
    accountId: reqStr(),
    accountName: reqStr(),
    serviceClass: reqStr(),
    isCriticalInfrastructure: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchProvisioningOrder = defineCreateObjectAction({
  objectType: objThermalProvisioningOrder,
  apiName: "dispatch-provisioning-order",
  displayName: "Dispatch Provisioning Order",
  description: "Dispatch a thermal provisioning order to the distribution network after safety review clearance.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    requestedVolumeM3: reqDbl(),
    requestedPressureBar: reqDbl(),
    provisioningDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateThermalSuspension = defineCreateObjectAction({
  objectType: objThermalSuspensionRecord,
  apiName: "initiate-thermal-suspension",
  displayName: "Initiate Thermal Suspension",
  description: "Initiate a suspension or disconnection of thermal supply, triggering hard safety gate evaluation.",
  status: "active",
  parameterConfiguration: {
    suspensionId: reqStr(),
    suspensionReason: reqStr(),
    lifeSupportClearance: reqBool(),
    suspensionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordMeterVerification = defineCreateObjectAction({
  objectType: objMeterVerificationRecord,
  apiName: "record-meter-verification",
  displayName: "Record Meter Verification",
  description: "Log a meter inspection and calibration result for a thermal supply point.",
  status: "active",
  parameterConfiguration: {
    verificationId: reqStr(),
    meterSerial: reqStr(),
    verificationDate: reqTs(),
    accuracyPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateSafetyGate = defineCreateObjectAction({
  objectType: objSafetyGateEvaluation,
  apiName: "evaluate-safety-gate",
  displayName: "Evaluate Safety Gate",
  description: "Perform or record a hard safety gate evaluation for life-support or critical-infrastructure clearance.",
  status: "active",
  parameterConfiguration: {
    evaluationId: reqStr(),
    gateType: reqStr(),
    evaluationResult: reqBool(),
    evaluatorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureTelemetryReading = defineCreateObjectAction({
  objectType: objThermalTelemetryReading,
  apiName: "capture-telemetry-reading",
  displayName: "Capture Telemetry Reading",
  description: "Ingest a new telemetry data point from the distribution network sensors.",
  status: "active",
  parameterConfiguration: {
    readingId: reqStr(),
    sensorId: reqStr(),
    temperatureCelsius: reqDbl(),
    pressureBar: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
