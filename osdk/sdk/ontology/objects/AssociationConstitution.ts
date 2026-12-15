import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { HistoricalFact } from './HistoricalFact.js';
import type { MemberEnterprise } from './MemberEnterprise.js';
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

export namespace AssociationConstitution {
  export type PropertyKeys =
    | 'compositionDescription'
    | 'constitutionId'
    | 'constitutionTitle'
    | 'createdAt'
    | 'duesStructure'
    | 'durationYears'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'memberId'
    | 'seatLocation'
    | 'updatedAt'
    | 'urlProvenance'
    | 'validationDigest';

  export interface Links {
    readonly constitutionRecord: $SingleLinkAccessor<MemberEnterprise>;
    readonly historicalFacts: HistoricalFact.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompositionDescription'
     */
    readonly compositionDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConstitutionId'
     */
    readonly constitutionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ConstitutionTitle'
     */
    readonly constitutionTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DuesStructure'
     */
    readonly duesStructure: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DurationYears'
     */
    readonly durationYears: $PropType['integer'] | undefined;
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
     *   display name: 'MemberId'
     */
    readonly memberId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeatLocation'
     */
    readonly seatLocation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UrlProvenance'
     */
    readonly urlProvenance: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AssociationConstitution, AssociationConstitution.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AssociationConstitution.Props = keyof AssociationConstitution.Props,
  > = $Osdk.Instance<AssociationConstitution, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AssociationConstitution.Props = keyof AssociationConstitution.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AssociationConstitution extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AssociationConstitution';
  primaryKeyApiName: 'constitutionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AssociationConstitution.ObjectSet;
    props: AssociationConstitution.Props;
    linksType: AssociationConstitution.Links;
    strictProps: AssociationConstitution.StrictProps;
    requiredProps: 'constitutionId';
    apiName: 'AssociationConstitution';
    description: 'The constitutional document or charter of MEDEF governing internal governance and member obligations.';
    displayName: 'Association Constitution';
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
      constitutionRecord: $ObjectMetadata.Link<MemberEnterprise, false>;
      historicalFacts: $ObjectMetadata.Link<HistoricalFact, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'constitutionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompositionDescription'
       */
      compositionDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConstitutionId'
       */
      constitutionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConstitutionTitle'
       */
      constitutionTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DuesStructure'
       */
      duesStructure: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DurationYears'
       */
      durationYears: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'MemberId'
       */
      memberId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeatLocation'
       */
      seatLocation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UrlProvenance'
       */
      urlProvenance: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.AssociationConstitution';
    status: 'ACTIVE';
    titleProperty: 'constitutionId';
    type: 'object';
    visibility: undefined;
  };
}

export const AssociationConstitution = {
  type: 'object',
  apiName: 'AssociationConstitution',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'constitutionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AssociationConstitution',
  },
} satisfies AssociationConstitution & { internalDoNotUseMetadata: { rid: string } } as AssociationConstitution;
