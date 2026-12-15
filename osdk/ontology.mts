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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4761 under ADR-2608130100 and ADR-0093.",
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

export const objRetailTransaction = defineObject({
  apiName: "RetailTransaction",
  displayName: "Retail Transaction",
  pluralDisplayName: "Retail Transactions",
  description: "A single sales or return transaction logged at the bookstore/newsstand/stationery storefront counter.",
  primaryKeyPropertyApiName: "transactionId",
  titlePropertyApiName: "transactionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    transactionId: str(),
    transactionType: str(),
    totalAmount: dbl(),
    quantitySold: int(),
    transactionTimestamp: ts(),
    paymentMethod: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInventoryItem = defineObject({
  apiName: "InventoryItem",
  displayName: "Inventory Item",
  pluralDisplayName: "Inventory Items",
  description: "A book, newspaper, periodical, or stationery SKU tracked in the storefront inventory system.",
  primaryKeyPropertyApiName: "skuId",
  titlePropertyApiName: "skuId",
  implementsInterfaces: interfaceMapping,
  properties: {
    skuId: str(),
    itemTitle: str(),
    categoryCode: str(),
    unitPrice: dbl(),
    currentStock: int(),
    reorderPoint: int(),
    lastRestocked: ts(),
    transactionId: str(),
    concernId: str(),
    orderId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFloorStaff = defineObject({
  apiName: "FloorStaff",
  displayName: "Floor Staff Member",
  pluralDisplayName: "Floor Staff Members",
  description: "A retail floor employee scheduled for shifts at the bookstore/newsstand/stationery storefront.",
  primaryKeyPropertyApiName: "staffId",
  titlePropertyApiName: "staffId",
  implementsInterfaces: interfaceMapping,
  properties: {
    staffId: str(),
    staffName: str(),
    roleCode: str(),
    hourlyRate: dbl(),
    activeStatus: bool(),
    hiredDate: ts(),
    shiftId: str(),
    transactionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A purchase order placed with a registered publisher or distributor vendor for restocking inventory.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    vendorName: str(),
    orderDate: ts(),
    expectedDelivery: ts(),
    totalCost: dbl(),
    fulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInventoryConcern = defineObject({
  apiName: "InventoryConcern",
  displayName: "Inventory Concern Flag",
  pluralDisplayName: "Inventory Concern Flags",
  description: "A flagged concern about stock levels, shrinkage, or supply disruption for a specific inventory item.",
  primaryKeyPropertyApiName: "concernId",
  titlePropertyApiName: "concernId",
  implementsInterfaces: interfaceMapping,
  properties: {
    concernId: str(),
    concernType: str(),
    severity: str(),
    flaggedAt: ts(),
    resolved: bool(),
    notes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStorefrontShift = defineObject({
  apiName: "StorefrontShift",
  displayName: "Storefront Shift",
  pluralDisplayName: "Storefront Shifts",
  description: "A scheduled shift assignment for floor staff at the bookstore/newsstand/stationery storefront.",
  primaryKeyPropertyApiName: "shiftId",
  titlePropertyApiName: "shiftId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shiftId: str(),
    shiftStart: ts(),
    shiftEnd: ts(),
    assignedStaffId: str(),
    confirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTransactionForItem = defineLink({
  apiName: "transactionForItem",
  one: {
    object: objRetailTransaction,
    metadata: {
      apiName: "inventoryItem",
      displayName: "inventoryItem",
      pluralDisplayName: "inventoryItem",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInventoryItem,
    metadata: {
      apiName: "relatedTransactions",
      displayName: "relatedTransactions",
      pluralDisplayName: "relatedTransactions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "transactionId",
});

export const linkConcernForItem = defineLink({
  apiName: "concernForItem",
  one: {
    object: objInventoryConcern,
    metadata: {
      apiName: "inventoryItem",
      displayName: "inventoryItem",
      pluralDisplayName: "inventoryItem",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInventoryItem,
    metadata: {
      apiName: "relatedConcerns",
      displayName: "relatedConcerns",
      pluralDisplayName: "relatedConcerns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "concernId",
});

export const linkOrderForItem = defineLink({
  apiName: "orderForItem",
  one: {
    object: objSupplyOrder,
    metadata: {
      apiName: "inventoryItem",
      displayName: "inventoryItem",
      pluralDisplayName: "inventoryItem",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInventoryItem,
    metadata: {
      apiName: "relatedOrders",
      displayName: "relatedOrders",
      pluralDisplayName: "relatedOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "orderId",
});

export const linkShiftAssignedToStaff = defineLink({
  apiName: "shiftAssignedToStaff",
  one: {
    object: objStorefrontShift,
    metadata: {
      apiName: "floorStaff",
      displayName: "floorStaff",
      pluralDisplayName: "floorStaff",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFloorStaff,
    metadata: {
      apiName: "assignedShifts",
      displayName: "assignedShifts",
      pluralDisplayName: "assignedShifts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "shiftId",
});

export const linkTransactionByStaff = defineLink({
  apiName: "transactionByStaff",
  one: {
    object: objRetailTransaction,
    metadata: {
      apiName: "floorStaff",
      displayName: "floorStaff",
      pluralDisplayName: "floorStaff",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFloorStaff,
    metadata: {
      apiName: "processedTransactions",
      displayName: "processedTransactions",
      pluralDisplayName: "processedTransactions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "transactionId",
});

export const actionLogRetailTransaction = defineCreateObjectAction({
  objectType: objRetailTransaction,
  apiName: "log-retail-transaction",
  displayName: "Log Retail Transaction",
  description: "Record a new sale or return transaction at the storefront counter, linking it to the relevant inventory item and floor staff member.",
  status: "active",
  parameterConfiguration: {
    transactionId: reqStr(),
    transactionType: reqStr(),
    totalAmount: reqDbl(),
    quantitySold: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagInventoryConcern = defineCreateObjectAction({
  objectType: objInventoryConcern,
  apiName: "flag-inventory-concern",
  displayName: "Flag Inventory Concern",
  description: "Raise a new inventory concern flag against a specific inventory item when stock levels, shrinkage, or supply disruption is detected.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    concernType: reqStr(),
    severity: reqStr(),
    flaggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "place-supply-order",
  displayName: "Place Supply Order",
  description: "Create a new purchase order with a registered publisher or distributor vendor to restock inventory items below their reorder point.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    vendorName: reqStr(),
    orderDate: reqTs(),
    expectedDelivery: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleFloorShift = defineCreateObjectAction({
  objectType: objStorefrontShift,
  apiName: "schedule-floor-shift",
  displayName: "Schedule Floor Shift",
  description: "Assign a shift to a floor staff member for a given time window at the storefront.",
  status: "active",
  parameterConfiguration: {
    shiftId: reqStr(),
    shiftStart: reqTs(),
    shiftEnd: reqTs(),
    assignedStaffId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveInventoryConcern = defineCreateObjectAction({
  objectType: objInventoryConcern,
  apiName: "resolve-inventory-concern",
  displayName: "Resolve Inventory Concern",
  description: "Mark an existing inventory concern as resolved after corrective action has been taken.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    concernType: reqStr(),
    severity: reqStr(),
    flaggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
