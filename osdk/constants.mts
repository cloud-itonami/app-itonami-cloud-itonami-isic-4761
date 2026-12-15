export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4761" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-476-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.bookstoreretailoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4761" as const;
export const ONTOLOGY_DISPLAY_NAME = "Bookstore Retail Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4761 bookstore/newsstand/stationery retail operations covering sales transactions, inventory management, floor-staff scheduling, supply-order coordination with publisher vendor" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/bookstore-retail-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RetailTransaction": "transactionId",
  "InventoryItem": "skuId",
  "FloorStaff": "staffId",
  "SupplyOrder": "orderId",
  "InventoryConcern": "concernId",
  "StorefrontShift": "shiftId"
} as const;
export const ACTION_BINDINGS = {
  "log-retail-transaction": {
    "objectType": "RetailTransaction",
    "primaryKey": "transactionId"
  },
  "flag-inventory-concern": {
    "objectType": "InventoryConcern",
    "primaryKey": "concernId"
  },
  "place-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "orderId"
  },
  "schedule-floor-shift": {
    "objectType": "StorefrontShift",
    "primaryKey": "shiftId"
  },
  "resolve-inventory-concern": {
    "objectType": "InventoryConcern",
    "primaryKey": "concernId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
