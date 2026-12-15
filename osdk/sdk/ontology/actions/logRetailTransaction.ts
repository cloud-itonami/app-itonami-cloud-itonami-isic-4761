import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logRetailTransaction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    paymentMethod: {
      displayName: 'PaymentMethod';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    quantitySold: {
      displayName: 'QuantitySold';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    totalAmount: {
      displayName: 'TotalAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    transactionId: {
      displayName: 'TransactionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transactionTimestamp: {
      displayName: 'TransactionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    transactionType: {
      displayName: 'TransactionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Record a new sale or return transaction at the storefront counter, linking it to the relevant inventory item and floor staff member.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly paymentMethod?: ActionParam.PrimitiveType<'string'> | null;

    readonly quantitySold: ActionParam.PrimitiveType<'integer'>;

    readonly totalAmount: ActionParam.PrimitiveType<'double'>;

    readonly transactionId: ActionParam.PrimitiveType<'string'>;

    readonly transactionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly transactionType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new sale or return transaction at the storefront counter, linking it to the relevant inventory item and floor staff member.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logRetailTransaction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logRetailTransaction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new sale or return transaction at the storefront counter, linking it to the relevant inventory item and floor staff member.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [paymentMethod]
 * @param {ActionParam.PrimitiveType<"integer">} quantitySold
 * @param {ActionParam.PrimitiveType<"double">} totalAmount
 * @param {ActionParam.PrimitiveType<"string">} transactionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [transactionTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} transactionType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logRetailTransaction extends ActionDefinition<logRetailTransaction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logRetailTransaction';
    description: 'Record a new sale or return transaction at the storefront counter, linking it to the relevant inventory item and floor staff member.';
    displayName: 'Log Retail Transaction';
    modifiedEntities: {
      RetailTransaction: {
        created: true;
        modified: false;
      };
    };
    parameters: logRetailTransaction.ParamsDefinition;
    rid: 'ri.action.log-retail-transaction';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-retail-transaction';

    signatures: logRetailTransaction.Signatures;
  };
  apiName: 'logRetailTransaction';
  type: 'action';
  unsanitizedApiName: 'log-retail-transaction';
  osdkMetadata: typeof $osdkMetadata;
}

export const logRetailTransaction: logRetailTransaction = {
  apiName: 'logRetailTransaction',
  type: 'action',
  unsanitizedApiName: 'log-retail-transaction',
  osdkMetadata: $osdkMetadata,
};
