export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-3530" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-353-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.steamchilledwaterdistribution" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic3530" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Thermal Supply Distribution Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 3530 steam and air conditioning supply operations covering customer intake, meter verification, thermal provisioning, safety-gated suspension, and telemetry recording." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/steam-chilled-water-distribution-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ThermalSupplyAccount": "accountId",
  "MeterVerificationRecord": "verificationId",
  "ThermalProvisioningOrder": "orderId",
  "ThermalSuspensionRecord": "suspensionId",
  "ThermalTelemetryReading": "readingId",
  "SafetyGateEvaluation": "evaluationId"
} as const;
export const ACTION_BINDINGS = {
  "register-thermal-supply-account": {
    "objectType": "ThermalSupplyAccount",
    "primaryKey": "accountId"
  },
  "dispatch-provisioning-order": {
    "objectType": "ThermalProvisioningOrder",
    "primaryKey": "orderId"
  },
  "initiate-thermal-suspension": {
    "objectType": "ThermalSuspensionRecord",
    "primaryKey": "suspensionId"
  },
  "record-meter-verification": {
    "objectType": "MeterVerificationRecord",
    "primaryKey": "verificationId"
  },
  "evaluate-safety-gate": {
    "objectType": "SafetyGateEvaluation",
    "primaryKey": "evaluationId"
  },
  "capture-telemetry-reading": {
    "objectType": "ThermalTelemetryReading",
    "primaryKey": "readingId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
