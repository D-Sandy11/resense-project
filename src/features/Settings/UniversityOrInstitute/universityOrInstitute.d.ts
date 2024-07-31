export interface IbluNodeDetails {
  orgId: string;
  startingYear: string;
  eduLevelOffer1: string;
  activeFrom: string;
  eduLevelOffer2: string;
  activeFrom2: string;
  appAffiliationType1: string;
  appAffiliationType2: string;
  appAffiliationType3: string;
  subFacultyData: IsubFacultyData[];
}

export interface IuniAndInstDetailsProps {
  handleOnEditBasicDetails: () => void;
}

export interface IbasicDetails {
  uniInstName: string;
  displayName: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  pincode: string;
  state: string;
  country: string;
  emailId: string;
  contactNumber: string;
  establishment_year: string;
}

export interface IbasicDetailsEditModal {
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  values: IbasicDetails;
  errors: FormikErrors<IbasicDetails>;
  setFieldValue: (field: string, value: string | string[] | number | undefined) => void;
  touched: FormikTouched<IbasicDetails>;
  countryOptions: IOption[];
  stateOptions: IOption[];
  onCountryChange: (selectedCountry: string) => void;
  organisation_type: string;
}

export interface IEduLevelItem {
  attributes: {
    uid?: string;
    id?: string;
    edu_level: string;
    active_from?: string;
    label?: string;
    activeFrom?: string;
  };
}

interface IStartingYearItem {
  startingYear: string;
  orgId: string;
  activeFrom?: string;
}

type SelectedItem = IEduLevelItem | IStartingYearItem | null;

export interface IbluNodeDetailsEditModal {
  contentTitle: string;
  values: IbluNodeDetails;
  errors: FormikErrors<IbluNodeDetails>;
  setFieldValue: (field: string, value: string | string[] | number | undefined) => void;
  touched: FormikTouched<IbluNodeDetails>;
  modalIdentifier: string;
  selectedItem: IEduLevelItem | IValuesStartingYear | null; //SelectedItem;
  academicYearsData: IUpdateUninstAcademicResponse;
}

export interface IOption {
  value: string;
  label: string;
}

export interface IBasicDetailsComponentProps {
  formik: FormikProps<FormValues>;
  isBasicDetailsModalOpen: boolean;
  toggleBasicDetailsModalOpen: () => void;
  handleFormSubmit: () => void;
  countryOptions: IOption[];
  stateOptions: IOption[];
  onCountryChange: (selectedCountry: string) => void;
  basicDetailsInitialValues: IBasicDetailsOrganizationValues;
  organisation_type: string;
}

export interface IBluNodeDetailsProps {
  isModalVisible: boolean;
  modalIdentifier: string;
  handleModalIdentifier?: (value: string) => void;
  toggleModal: () => void;
  formik: FormikProps<FormValues>;
  handleFormSubmit: () => void;
  bluNodeDetailsInitialValues: IBluNodeDetailsInitialValuesi;
  academicYearsData: IUpdateUniInstAcademicResponsei;
  handleEditClick: (item: TItemType, modifier: string) => void;
  selectedItem: IEduLevelItem | IValuesStartingYear | null;
  organisation_type: string;
}

interface IAdmin {
  id: string;
  type: string;
  attributes: string[];
}

interface IEduLevelAttributes {
  uid: string;
  edu_level: string;
  active_from: string;
  created_by: string;
  updated_by: string;
  created_at: string;
  updated_at: string;
}

export interface IEduLevel {
  id: string;
  attributes: IEduLevelAttributes;
}

interface IAddressAttributes {
  line1: string;
  line2: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  created_at: string;
  updated_at: string;
}

interface IOrgAddress {
  id: string;
  type: string;
  attributes: IAddressAttributes;
}

interface IOrgnizationData {
  display_name: string;
  display_status: string;
  name: string;
  uid: string;
  org_code: string;
  org_type: OrgType;
  parent_org_uid: string;
  email: string;
  phone: string;
  status: string;
  primary_support_coordinator_uid: string;
  secondary_support_coordinator_uid: string;
  sub_faculties: string[];
  affiliation_types: string[];
  billing_raised_to_org_uid: string | null;
  view_only_days: string | null;
  establishment_year: string;
  starting_academic_year: string | null;
  allow_view_only: boolean;
  reject_reason: string | null;
  created_by: string;
  updated_by: string;
  created_at: string;
  updated_at: string;
  managed_by: ManagedBy;
  starting_academic_year?: string;
  edu_level: {
    data: IEduLevel[];
  };
  address: {
    data: IOrgAddress;
  };
  admin: {
    data: IAdmin[];
  };
}

export type IOrgnizationItem = {
  attributes: IOrgnizationData;
};

export interface IUpdateUniInstResponse {
  data?: {
    data: IOrgnizationItem;
    message: string;
    success: boolean;
  } | void;
  error?: unknown;
}

interface IUpdateUniInstAcademicResponse {
  academic_years_dropdown: IOption[];
}

interface IBluNodeDetailsInitialValues {
  uniInstName: string;
  displayName: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  pincode: string;
  state: string;
  country: string;
  emailId: string;
  contactNumber: string;
  establishment_year: string;
}

interface IBasicDetailsOrganizationValues {
  uniInstName: string;
  displayName: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  pincode: string;
  state: string;
  country: string;
  emailId: string;
  contactNumber: string;
  establishment_year: string;
}

export interface IValuesStartingYear {
  orgId: string;
  startingYear: string | null;
  subFacultyData: { srNo: number; subFacultyOfStudy: string }[];
  edu_level: {
    id?: string;
    type?: string;
    attributes?: {
      uid?: string;
      edu_level?: string;
      active_from?: string;
      created_by?: string;
      updated_by?: string;
      created_at?: string;
      updated_at?: string;
    };
  }[];
  affiliation_types: string[];
  activeFrom: string | undefined;
  selectedEduId: string;
  active_from?: string;
}

export interface IBasicDetailContainerProps {
  organisationDetails: IOrgnizationItem;
}

export interface IBluNodeDetailContainerProps {
  organisationDetails: IOrgnizationItem;
}

export interface IFetchOrganisationDetailsRequest {
  filter: {
    org_uid: string;
  };
}

export interface IFetchOrganisationDetailsResponce {
  success: boolean;
  data: { id: string; type: string; attributes: IOrgnizationData };
  message: string;
}

interface IAddress {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  country: string;
  pincode: string | number;
}

interface IOrganisation {
  name?: string;
  email?: string;
  phone?: string;
  establishment_year?: string;
  address?: IAddress;
  starting_academic_year?: string;
}

interface IOrgEduLevel {
  active_from?: string;
}
export interface IUpdataOrganisationRequest {
  organisation?: IOrganisation;
  org_edu_level?: IOrgEduLevel;
  uid: string;
}

export interface IUpdataOrganisationResponce {
  success: boolean;
}

export interface IFetchStatesRequest {
  filter: {
    country: string;
  };
}

interface IStateData {
  state: string[];
}

export interface IFetchStatesResponse {
  success: boolean;
  data: IStateData;
  message: string;
}

export interface IFetchRegionRequest {
  filter: {
    selectedCountry: string;
  };
}

interface ICountry {
  country_name: string;
  country_code: string;
}

interface ICountryData {
  country: ICountry[];
}

export interface IFetchRegionResponse {
  success: boolean;
  data: ICountryData;
  message: string;
}

export interface IFetchAcademicYearsRequest {
  org_uid: string;
  // Add other query parameters if any
}

interface IAcademicData {
  academic_years_dropdown: IOption[];
}

interface IFetchAcademicYearsResponse {
  success: boolean;
  data: IAcademicData;
  message: string;
}

export interface IListKeyValueDataResponse {
  data: IListKeyValueData;
}

interface IListKeyValueData {
  sub_faculties: { value: string; label: string }[];
  affiliation_types: { value: string; label: string }[];
  edu_levels: { value: string; label: string }[];
}

export interface IModifiedEduLevel {
  attributes: {
    label: string | undefined;
    edu_level: string;
  };
}
