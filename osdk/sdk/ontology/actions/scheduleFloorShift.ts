import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleFloorShift {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedStaffId: {
      displayName: 'AssignedStaffId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    confirmed: {
      displayName: 'Confirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shiftEnd: {
      displayName: 'ShiftEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    shiftId: {
      displayName: 'ShiftId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shiftStart: {
      displayName: 'ShiftStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Assign a shift to a floor staff member for a given time window at the storefront.
   */
  export interface Params {
    readonly assignedStaffId: ActionParam.PrimitiveType<'string'>;

    readonly confirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly shiftEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly shiftId: ActionParam.PrimitiveType<'string'>;

    readonly shiftStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assign a shift to a floor staff member for a given time window at the storefront.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleFloorShift.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleFloorShift.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assign a shift to a floor staff member for a given time window at the storefront.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assignedStaffId
 * @param {ActionParam.PrimitiveType<"boolean">} [confirmed]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftEnd
 * @param {ActionParam.PrimitiveType<"string">} shiftId
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleFloorShift extends ActionDefinition<scheduleFloorShift.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleFloorShift';
    description: 'Assign a shift to a floor staff member for a given time window at the storefront.';
    displayName: 'Schedule Floor Shift';
    modifiedEntities: {
      StorefrontShift: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleFloorShift.ParamsDefinition;
    rid: 'ri.action.schedule-floor-shift';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-floor-shift';

    signatures: scheduleFloorShift.Signatures;
  };
  apiName: 'scheduleFloorShift';
  type: 'action';
  unsanitizedApiName: 'schedule-floor-shift';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleFloorShift: scheduleFloorShift = {
  apiName: 'scheduleFloorShift',
  type: 'action',
  unsanitizedApiName: 'schedule-floor-shift',
  osdkMetadata: $osdkMetadata,
};
