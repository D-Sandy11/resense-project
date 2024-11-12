export interface ICurriculumSchemeComponent {
  form: FormInstance;
  eduLevels: Array;
  selectedEduLevel?: string;
  selectedEduLevelLabel?: string;
  isModalOpen: boolean;
  handleEduLevelChange: (value: string, label: IValueLabel) => void;
  toggleModalOpen: () => void;
  handleOnCancel: () => void;
  handleSchemeInfoClick: (id: string) => void;
  handleAddModalProgram: () => void;
  handleRemoveProgram: (uidToRemove: string) => void;
  handleProgramChange: (uid: string, value: string) => void;
  handleFormSubmit: (values: ICreateCurriculumScheme) => void;
  modalPrograms: ITransformedProgram[];
  selectedSchemeInfoFromList: string;
  orgType: string;
  form: FormInstance;
  curriculumSchemeOptions: IValueLabel[];
  dropDownProgramData: IValueLabel[];
  curriculumSchemeData?: ISingleCurriculumSchemeFetch;
  selectedScheme?: ICurriculumScheme;
  programListDataForEdit?: ITransformedProgram[];
  handleOnApply?: (keys: string[], column: string) => void;
  toggleModalOpenClone: () => void;
  handleOnCancelClone: () => void;
  cloneForm: FormInstance;
  isModalOpenClone: boolean;
  selectedSchemePrograms: ITransformedProgram[];
  handleSchemeSelection: (schemeUid: string) => Promise<void>;
  handleOnCloneSubmit: (values: ICloneCurriculumSchemePayload) => Promise<void>;
  isBosScheme: boolean;
  programListData?: IValueLabel[];
  cloneProgramListDataToSend?: IValueLabel[];
  titleForModalBody: string;
  normalEduLevelList?: IValueLabel[];
  handleEduLevelChangeOnIndex: (value: string, label: IValueLabel) => void;
  selectedLevelForIndexPage: string;
  selectedEduLevelLabelForIndexPage: string;
}

export interface ISchemeInfoBody {
  curriculumSchemeData?: ISingleCurriculumSchemeFetch;
}

export interface ICurriculumSchemeModalBody {
  form: FormInstance;
  formName: string;
  selectedEduLevelValue: string;
  selectedEduLevelLabel: string;
  eduLevels?: IValueLabel[];
  handleEduLevelChange: (value: string, label: IValueLabel) => void;
  handleProgramChange: (uid: string, value: string) => void;
  handleRemoveProgram: (uidToRemove: string) => void;
  handleAddModalProgram: () => void;
  handleFormSubmit: (values: ICreateCurriculumScheme) => void;
  modalPrograms: ITransformedProgram[];
  dropDownProgramData: IValueLabel[];
  orgType: string;
  isDeleteAction?: boolean;
  initialValues?: ISingleCurriculumSchemeFetch;
  curriculumSchemeName?: string;
  matchedEduLevel?: string;
  programListData?: IValueLabel[];
  isBosScheme: boolean;
}

export interface IHonorsColumns {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  width?: number;
  render?: (item: IHonor) => JSX.Element | string | undefined;
}

export interface IModalProgramType {
  uid: string;
  program: string;
}

export interface IParamsData {
  edu_level: string;
  bos_scheme?: boolean;
}

export interface ICurriculumSchemeListResponse {
  success: boolean;
  data: {
    curriculum_scheme_list: Array<ICurriculumScheme>;
    programs_list: Array<IValueLabel>;
  };
  message: string;
}

export interface ICurriculumScheme {
  value: string;
  label: string;
  honor_visible: boolean;
  bos_visible: boolean;
  minor_visible: boolean;
}

export interface IValueLabel {
  value: string;
  label: string;
}

export interface ICreateCurriculumScheme {
  name: string;
  edu_level: string;
  code: string;
  scheme_type: string;
  approval_date: string; // Format should be DD/MM/YYYY
  program_uids: string[]; // Array of UIDs
  scheme_uid?: string;
  is_bos_scheme?: boolean;
  clone?: boolean;
}

export interface IProgramValue {
  program: string;
  programValue: string;
}
export interface ICloneCurriculumSchemePayload extends ICreateCurriculumScheme {
  program_uids: IProgramValue[];
}

export interface ICurriculumSchemeAttriutes {
  uid: string;
  org_uid: string;
  name: string;
  code: string;
  scheme_type: string;
  edu_level: string;
  approval_date: string; // ISO Date format YYYY-MM-DD
  is_deleteable: boolean;
}
export interface ICurriculumSchemeCreateResponse {
  success: boolean;
  error?: IErrorResponse;
  data: {
    success?: boolean;
    id: string;
    type: string;
    attributes: ICurriculumSchemeAttriutes;
  };
  message: string;
}

export interface IErrorResponse {
  status: number;
  data: Record<string, string[] | string>;
}

// for a single fetch
export interface IProgram {
  value: string;
  label: string;
  is_removable: boolean;
}

export interface ICurriculumSchemeData {
  id: string;
  type: string;
  attributes: ISingleCurriculumSchemeFetch;
}

export interface ICurriculumSchemeFetchResponse {
  success: boolean;
  data: ICurriculumSchemeData;
  message: string;
}
export interface ISingleCurriculumSchemeFetch {
  uid: string;
  org_uid: string;
  name: string;
  code: string;
  scheme_type: string;
  edu_level: string;
  is_deleteable: boolean;
  approval_date: string;
  is_scheme_type_editable: boolean;
  program_list: IProgram[];
}

export interface ICurriculumSchemeActionPopoverContainer {
  item?: ISingleCurriculumSchemeFetch;
  actionList: IAction[];
  programListDataForEdit?: ITransformedProgram[];
  dropDownProgramData: dropDownProgramData;
  handleSchemeInfoClick: (id: string) => void;
  isBosScheme: boolean;
}

export interface ITransformedProgram {
  uid: string;
  programUid: string;
  programValue: string;
}

export interface IMinorQualificationActionPopoverContainer {
  item: IMinorQualificationAttributes;
}

export interface IHonorsBody {
  honorsListData?: IHonor[];
  curriculumSchemeProgramDropdown?: IValueLabel[];
  handleOnApply?: (keys: string[], column: string) => void;
  curriculumSchemeName?: string;
  isModalOpenHonors?: boolean;
  toggleModalOpenHonors?: () => void;
  honors_form: FormInstance;
  handleOnCancel: () => void;
  handleFormSubmit: (values: ICreateHonor) => void;
  selectedProgramLabel?: string;
  selectedProgramValue?: string;
  handleProgramDropdownChange: (value: string, option: IValueLabel) => void;
  honorsList: IHonorList[];
  handleAddHonor: () => void;
  handleEditHonor: (
    uid: string,
    updatedHonor: {
      name?: string;
      code?: string;
    },
  ) => void;
  handleRemoveHonor: (uid: string) => void;
  curriculumSchemeData?: ISingleCurriculumSchemeFetch;
  useGlobalPrefix: boolean;
  handleGlobalPrefixChange: (e: CheckboxChangeEvent) => Promise<void>;
  getPrefixCodeValue: () => string;
}

export interface IFetchHonorsParams {
  scheme_uid: string;
  program_uid: string;
}

export interface IHonorList {
  uid: string;
  name: string;
  code: string;
}

export interface IHonorAttributes {
  uid: string;
  org_uid: string;
  name: string;
  code: string;
  is_deleteable: boolean;
  scheme_uid: string;
  program_uid: string;
  is_name_editable: boolean;
  scheme_name: string;
  program_name: string;
}

export interface IHonor {
  id: string;
  type: string;
  attributes: IHonorAttributes;
}

export interface IFetchHonorsListResponse {
  success: boolean;
  data: IHonor[];
  message: string;
}

export interface IFetchHonorResponse {
  success: boolean;
  data: IHonor;
  message: string;
}

export interface IFilterValues {
  column: string;
  value: string[];
}

export interface IHonorsActionPopoverContainer {
  item: IHonor;
  actionList: IAction[];
  curriculumSchemeProgramDropdown?: IValueLabel[];
}

export interface IHonorsModalBody {
  form: FormInstance;
  formName: string;
  handleFormSubmit: (values: ICreateHonor) => void;
  honorData?: IHonor;
  honorsName?: string;
  isDeleteAction?: boolean;
  isEditAction?: boolean;
  initialValues?: IHonorAttributes;
  curriculumSchemeName?: string;
  programDropdown?: IValueLabel[];
  selectedProgramLabel?: string;
  selectedProgramValue?: string;
  honorsList: IHonorList[];
  handleAddHonor?: () => void;
  handleEditHonor: (
    uid: string,
    updatedHonor: {
      name?: string;
      code?: string;
    },
  ) => void;
  curriculumSchemeData?: ISingleCurriculumSchemeFetch;
  handleRemoveHonor?: (uid: string) => void;
  useGlobalPrefix?: boolean;
  handleGlobalPrefixChange?: (e: CheckboxChangeEvent) => Promise<void>;
  handleProgramDropdownChange?: (value: string, option: IValueLabel) => void;
  getPrefixCodeValue?: () => string;
}

export interface ICreateHonor {
  scheme_uid: string;
  program_uid: string;
  honors: IHonorValueLabel[];
}

export interface IHonorValueLabel {
  name: string;
  code: string;
}

export interface IHonorsContainer {
  selectedSchemeInfoFromList: string;
  curriculumSchemeData?: ISingleCurriculumSchemeFetch;
}

export interface IBOSMinorsBody {
  isModalOpenBOSMinors: boolean;
  form: FormInstance;
  formName?: string;
  handleOnCancel: () => void;
  toggleModalOpen: () => void;
  bosMinorsList: IBOSMinors[];
  handleAddBOSMinor: () => void;
  handleRemoveBOSMinor: (uid: string) => void;
  handleFieldChange: (uid: string, field: keyof IPayloadBOSMinors, value: string) => void;
  curriculumSchemeData?: ISingleCurriculumSchemeFetch;
  handleFormSubmit;
  isDeleteAction?: boolean;
  bosMinorName?: string;
  bosMinorsListData?: IValueLabel[];
  minorsQualificationListData?: IValueLabel[];
  bosMinorsTableData?: IBOSMinorResponseData[];
}

export interface IBOSMinors {
  uid: string;
  bos_minor: string;
  bos_minor_code: string;
  minor_qualification_title: string;
}

// Interface for the data object
interface IBOSMinorsMinorQualData {
  bos_data_list: IValueLabel[];
  minor_qual_title_list: IValueLabel[];
}

// Interface for the overall API response
interface IFetchBOSMinorsMinorQualTitleResponse {
  success: boolean;
  data: IBOSMinorsMinorQualData;
  message: string;
}

export interface IBOSMinorsContainer {
  curriculumSchemeData?: ISingleCurriculumSchemeFetch;
}

export interface IMinorsContainer {
  curriculumSchemeData?: ISingleCurriculumSchemeFetch;
  isBosScheme: boolean;
}

export interface IBOSMinorModalBody {
  form: FormInstance;
  formName?: string;
  bosMinorsList: IBOSMinors[];
  handleAddBOSMinor?: () => void;
  handleRemoveBOSMinor?: (uid: string) => void;
  handleFieldChange: (uid: string, field: keyof IPayloadBOSMinors, value: string) => void;
  curriculumSchemeData?: ISingleCurriculumSchemeFetch;
  handleFormSubmit;
  isDeleteAction?: boolean;
  bosMinorName?: string;
  isEditAction?: boolean;
  bosMinorsListData?: IValueLabel[];
  minorsQualificationListData?: IValueLabel[];
  initialValues?: IBOSMinorAttributes;
}

// Interface for the BOS Minor items
interface IBOSMinorItem {
  name: string;
  code: string;
  minor_qual_title_uid: string;
}

export interface ICreateBOSMinorPayload {
  scheme_uid: string;
  bos_uid: string;
  minor_type: string;
  bos_minor: IBOSMinorItem[];
}

// Interface for the attributes in the response
export interface IBOSMinorAttributes {
  uid: string;
  org_uid: string;
  name: string;
  code: string;
  minor_type: string;
  is_deleteable: boolean;
  scheme_uid: string;
  minor_qual_title_uid: string;
  bos_uid: string;
  scheme_name: string;
  bos_name: string;
  minor_qual_title: string;
}

// Interface for the data structure in the response
export interface IBOSMinorResponseData {
  id: string;
  type: string;
  attributes: IBOSMinorAttributes;
}

// Interface for the complete response structure
export interface ICreateBOSMinorResponse {
  success: boolean;
  data: IBOSMinorResponseData;
  message: string;
}

export interface IGetBOSMinorResponse {
  success: boolean;
  data: IBOSMinorResponseData[]; // Array of BOS Minors
  message: string;
}

export interface IBOSMinorsActionPopoverContainer {
  item: IBOSMinorResponseData;
}

export interface IPayloadBOSMinors {
  [key: string]: string;
  scheme_uid: string;
  bos_uid: string;
  minor_type: string;
}

interface ITransformedDataBOSMinors {
  bos_minor: {
    scheme_uid: string;
    bos_uid: string;
    minor_type: string;
    bos_minor: Array<{
      name: string;
      code: string;
      minor_qual_title_uid: string;
    }>;
  };
}

// Interface for the transformed payload data
export interface ITransformedBOSMinorPayload {
  scheme_uid: string;
  bos_uid: string;
  minor_type: string;
  bos_minor: Array<{ name: string; code: string; minor_qual_title_uid: string }>;
}

export interface IMinorsBody {
  isUniversity: boolean;
  form: FormInstance;
  isModalOpenMinors: boolean;
  toggleModalOpen: () => void;
  handleOnCancel: () => void;
  useGlobalPrefix: boolean;
  selectedEducationUnitLabel: string;
  selectedEducationUnitValue: string;
  educationUnitList: IValueLabel[];
  handleEducationalUnitDropdownChange: (value: string, option: IValueLabel) => void;
  curriculumSchemeData?: ISingleCurriculumSchemeFetch;
  offeredByListData?: IDepartmentData[];
  handleCheckboxChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleAddMinor: () => void;
  handleRemoveMinor: (uid: string) => void;
  handleFieldChange: (uid: string, field: string, value: string) => void;
  minorsList: IMinorsList[];
  minorQualificationTitles?: IValueLabel[];
  minorsData?: ISchemeMinorResponseData[];
  bosMinorsList?: IBOSMinorsListData[];
  handleOfferedByDropdownChange: (value: string) => void;
  isBosScheme: boolean;
  handleFormSubmit: function;
  usePrefixCode: boolean;
  setUsePrefixCode: React.Dispatch<React.SetStateAction<boolean>>;
  selectedDepartmentCode: string;
  setSelectedDepartmentCode: React.Dispatch<React.SetStateAction<string>>;
  getPrefixCodeValue: () => string;
  handleBOSMinorChange: (minorUid: string, value: string) => void;
}

export interface IMinorsEntry {
  uid: string;
  bos_minor: string;
  minor_code: string;
  minor_qualification_title: string;
}

export interface IMinorColumns {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  width?: number;
  render?: (item: ISchemeMinorResponse) => JSX.Element | string | undefined;
  filters?: { text: string; value: string }[];
  onFilter?: (value: boolean | Key, record: ISchemeMinorResponse) => boolean;
  sorter?:
    | boolean
    | CompareFn<ISchemeMinorResponse>
    | { compare?: CompareFn<ISchemeMinorResponse> | undefined; multiple?: number | undefined }
    | undefined;
}

// Interface for individual SchemeMinor attributes
interface IMinorAttributes {
  uid: string;
  org_uid: string;
  minor_code: string;
  is_deleteable: boolean;
  minor_type: string;
  scheme_uid: string;
  edu_unit_uid: string;
  bos_minor_uid?: string; // Make this optional to allow undefined
  minor_qual_title_uid: string;
  offered_by_uid: string;
  offered_by_name: string;
  minor_name?: string;
  scheme_name: string;
  educational_unit_name: string;
  bos_minor_name?: string;
  minor_qual_title: string;
}

// Interface for a single SchemeMinor item
interface ISchemeMinorResponse {
  id: string;
  type: string;
  attributes: IMinorAttributes;
}

// Interface for the API response structure
interface ISchemeMinorResponseData {
  success: boolean;
  data: ISchemeMinorResponse[];
  message: string;
}

export interface IBOSMinorColumns {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  width?: number;
  render?: (item: IBOSMinorResponseData) => JSX.Element | string | undefined;
  filters?: { text: string; value: string }[];
  onFilter?: (value: boolean | Key, record: IBOSMinorResponseData) => boolean;
  sorter?:
    | boolean
    | CompareFn<IBOSMinorResponseData>
    | { compare?: CompareFn<IBOSMinorResponseData> | undefined; multiple?: number | undefined }
    | undefined;
}

export interface IBOSMinorsListData {
  value: string;
  label: string;
  minor_qual_title: IValueLabel;
  // minor_qual_title: string;
  // minor_qual_title_uid: string;
}

export interface IMinorsModalBody {
  form: FormInstance;
  curriculumSchemeData?: ISingleCurriculumSchemeFetch;
  formName: string;
  handleEducationalUnitDropdownChange: (value: string, option: IValueLabel) => void;
  selectedEducationUnitValue: string;
  educationUnitList: IValueLabel[];
  isDeleteAction?: boolean;
  isEditAction?: boolean;
  isUniversity: boolean;
  offeredByListData?: IDepartmentData[];
  useGlobalPrefix?: boolean;
  handleCheckboxChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  handleAddMinor?: () => void;
  handleRemoveMinor?: (uid: string) => void;
  handleFieldChange: (uid: string, field: string, value: string) => void;
  minorsList?: IMinorsList[];
  minorQualificationTitles?: IValueLabel[];
  bosMinorsList?: IBOSMinorsListData[];
  handleOfferedByDropdownChange?: (value: string) => void;
  isBosScheme: boolean;

  // !! TODO !!
  handleFormSubmit: function;
  initialValues?: ISingleMinorFetchAttributes;
  usePrefixCode?: boolean;
  setUsePrefixCode?: React.Dispatch<React.SetStateAction<boolean>>;
  selectedDepartmentCode?: string;
  setSelectedDepartmentCode?: React.Dispatch<React.SetStateAction<string>>;
  getPrefixCodeValue?: () => string;
  selectedBOSMinor?: string;
  handleBOSMinorChange?: (minorUid: string, value: string) => void;
}

export interface IMinorsList {
  uid: string;
  bos_minor: string;
  minor_code: string;
  minor_qualification_title: string;
}
interface IDepartmentData {
  value: string;
  label: string;
  type: string;
  code: string;
}

interface IOfferedByData {
  department_data_list: IDepartmentData[];
}

interface IOfferedByResponse {
  success: boolean;
  data: IOfferedByData;
  message: string;
}

export interface ICloneSchemeModalBody {
  form: FormInstance;
  formName: string;
  isUniversity: boolean;
  dropDownProgramData?: IValueLabel[];
  eduLevels: Array;
  selectedEduLevel?: string;
  handleEduLevelChange: (value: string, label: IValueLabel) => void;
  curriculumSchemeOptions?: IValueLabel[];
  handleFormSubmit: (values: ICloneCurriculumSchemePayload) => Promise<void>;
  selectedEduLevelLabel?: string;
  programListData?: IValueLabel[];
  programsForCloneScheme?: IProgram[];
  handleCloneEduLevelChange: (value: string) => void;
}

export interface ISchemeContent {
  items: TabItem[];
  curriculumSchemeOptions: IValueLabel[];
  handleSchemeInfoClick: (id: string) => void;
  curriculumSchemeData?: ISingleCurriculumSchemeFetch;
  filteredActionItems: IAction[];
  dropDownProgramData: IValueLabel[];
  isBosScheme: boolean;
}

export interface IFetchBOSMinorsListResponse {
  success: boolean;
  data: IBOSMinorsListDataResponse;
  message: string;
}

// Interface for the data section of the response
export interface IBOSMinorsListDataResponse {
  bos_minor_list: IBOSMinorsListData[];
  minor_qual_title_list?: IValueLabel[];
}

export interface IParamsDataToFetchBOSMinors {
  offered_by_uid: string;
  scheme_uid: string;
  bos_scheme: boolean;
}

export interface IFetchProgramsListResponse {
  success: boolean;
  data: {
    programs_list: IValueLabel[];
  };
  message: string;
}

export interface IFetchOfferedByListRequest {
  edu_unit_uid?: string;
  scheme_uid: string;
}

export interface IMinorsCreateApiPayload {
  minor: {
    scheme_uid: string;
    edu_unit_uid?: string;
    offered_by_uid: string;
    minor_type: string;
    minors: {
      bos_minor_uid?: string;
      minor_name?: string;
      minor_code: string;
      minor_qual_title_uid: string;
    }[];
  };
}

export interface ISchemeMinorAttributes {
  uid: string;
  org_uid: string;
  minor_code: string;
  is_deleteable: boolean;
  minor_type: string;
  scheme_uid: string;
  edu_unit_uid: string;
  bos_minor_uid?: string;
  minor_qual_title_uid: string;
  offered_by_uid: string;
  offered_by_name: string;
  minor_name?: string;
  scheme_name: string;
  educational_unit_name: string;
  bos_minor_name?: string;
  minor_qual_title: string;
}

// Response data structure for a single scheme minor
export interface ISchemeMinorResponseData {
  id: string;
  type: string;
  attributes: ISchemeMinorAttributes;
}

// Main response structure

export interface ICreateSchemeMinorResponse {
  success: boolean;
  data: ISchemeMinorResponseData;
  message: string;
}

export interface IGetSchemeMinorsResponse {
  success: boolean;
  data: ISchemeMinorResponseData[]; // Array of scheme minors
  message: string;
}

export interface ISchemeMinorPayload {
  scheme_uid: string;
  edu_unit_uid: string;
  offered_by_uid: string;
  minor_type: string;

  // Allow dynamic keys with string values
  [key: `bos_minor_${string}`]: string;
  [key: `minor_code_${string}`]: string;
  [key: `minor_qualification_title_${string}`]: string;
}

export interface IMinorsActionPopoverContainer {
  item: ISchemeMinorResponse;
  actionList: IAction[];
}

export interface IGetSingleMinorResponse {
  success: boolean;
  data: ISingleMinorFetch;
  message: string;
}

export interface ISingleMinorFetch {
  id: string;
  type: string;
  attributes: ISingleMinorFetchAttributes;
}

export interface ISingleMinorFetchAttributes {
  uid: string;
  org_uid: string;
  minor_code: string;
  is_deleteable: boolean;
  minor_type: string;
  scheme_uid: string;
  edu_unit_uid: string;
  bos_minor_uid: string;
  minor_qual_title_uid: string;
  offered_by_uid: string;
  is_minor_name_editable: boolean;
  is_minor_type_editable: boolean;
  is_minor_qual_title_editable: boolean;
  offered_by_name: string;
  minor_name: string;
  scheme_name: string;
  educational_unit_name: string;
  bos_minor_name: string;
  minor_qual_title: string;
}

export interface IGetProgramListForCurriculumSchemeHonors {
  success: boolean;
  data: { programs_list: IValueLabel[] };
  message: string;
}

export interface ICloneCurriculumSchemeContainer {
  isUniversity: boolean;
  isBosScheme: boolean;
  normalEduLevelList?: IValueLabel[];
  isModalOpenClone: boolean;
  handleOnCancelClone: () => void;
  toggleModalOpenClone: () => void;
  cloneForm: FormInstance;
}

interface IProgramField {
  program: string;
  programValue: string;
}
