import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { StorefrontShift } from './StorefrontShift.js';
import type { RetailTransaction } from './RetailTransaction.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace FloorStaff {
  export type PropertyKeys =
    | 'activeStatus'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hiredDate'
    | 'hourlyRate'
    | 'roleCode'
    | 'shiftId'
    | 'staffId'
    | 'staffName'
    | 'transactionId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assignedShifts: $SingleLinkAccessor<StorefrontShift>;
    readonly processedTransactions: $SingleLinkAccessor<RetailTransaction>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActiveStatus'
     */
    readonly activeStatus: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HiredDate'
     */
    readonly hiredDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HourlyRate'
     */
    readonly hourlyRate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RoleCode'
     */
    readonly roleCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShiftId'
     */
    readonly shiftId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StaffId'
     */
    readonly staffId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'StaffName'
     */
    readonly staffName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransactionId'
     */
    readonly transactionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FloorStaff, FloorStaff.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FloorStaff.Props = keyof FloorStaff.Props,
  > = $Osdk.Instance<FloorStaff, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FloorStaff.Props = keyof FloorStaff.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FloorStaff extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FloorStaff';
  primaryKeyApiName: 'staffId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FloorStaff.ObjectSet;
    props: FloorStaff.Props;
    linksType: FloorStaff.Links;
    strictProps: FloorStaff.StrictProps;
    requiredProps: 'staffId';
    apiName: 'FloorStaff';
    description: 'A retail floor employee scheduled for shifts at the bookstore/newsstand/stationery storefront.';
    displayName: 'Floor Staff Member';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      assignedShifts: $ObjectMetadata.Link<StorefrontShift, false>;
      processedTransactions: $ObjectMetadata.Link<RetailTransaction, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'staffId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActiveStatus'
       */
      activeStatus: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HiredDate'
       */
      hiredDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HourlyRate'
       */
      hourlyRate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RoleCode'
       */
      roleCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShiftId'
       */
      shiftId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StaffId'
       */
      staffId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StaffName'
       */
      staffName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransactionId'
       */
      transactionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FloorStaff';
    status: 'ACTIVE';
    titleProperty: 'staffId';
    type: 'object';
    visibility: undefined;
  };
}

export const FloorStaff = {
  type: 'object',
  apiName: 'FloorStaff',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'staffId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FloorStaff',
  },
} satisfies FloorStaff & { internalDoNotUseMetadata: { rid: string } } as FloorStaff;
