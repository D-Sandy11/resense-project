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
  handleRemoveProgram: (indexToDelete: number) => void;
  handleProgramChange: (index: number, value: string) => void;
  handleFormSubmit: (values: ICreateCurriculumScheme) => void;
  modalPrograms: IModalProgramType[];
  selectedSchemeInfoFromList: string;
  orgType: string;
  form: FormInstance;
  curriculumSchemeOptions: IValueLabel[];
  dropDownProgramData: IValueLabel[];
  curriculumSchemeData?: ISingleCurriculumSchemeFetch;
  selectedScheme?: ICurriculumScheme;
  programListDataForEdit?: TransformedProgram[];
  handleOnApply?: (keys: string[], column: string) => void;
}

export interface ISchemeInfoBody {
  curriculumSchemeData?: ISingleCurriculumSchemeFetch;
}

export interface ICurriculumSchemeModalBody {
  form: FormInstance;
  formName: string;
  selectedEduLevelValue: string;
  selectedEduLevelLabel: string;
  eduLevels: Array;
  handleEduLevelChange: (value: string, label: IValueLabel) => void;
  handleProgramChange: (index: number, value: string) => void;
  handleRemoveProgram: (indexToDelete: number) => void;
  handleAddModalProgram: () => void;
  handleFormSubmit: (values: ICreateCurriculumScheme) => void;
  modalPrograms: IModalProgramType[];
  dropDownProgramData: IValueLabel[];
  orgType: string;
  isDeleteAction?: boolean;
  initialValues?: ISingleCurriculumSchemeFetch;
  curriculumSchemeName?: string;
  matchedEduLevel?: string;
}

export interface IHonorsColumns {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  width?: number;
  render?: (item: IToolResponse) => JSX.Element | string | undefined;
}

export interface IModalProgramType {
  uid: string;
  program: string;
}

export interface IParamsData {
  edu_level: string;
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
  programListDataForEdit?: TransformedProgram[];
  dropDownProgramData: dropDownProgramData;
  handleSchemeInfoClick: (id: string) => void;
}

export interface TransformedProgram {
  uid: string;
  program: string;
}

export interface IMinorQualificationActionPopoverContainer {
  item: IMinorQualificationAttributes;
}

export interface IHonorsBody {
  honorsListData?: IHonor[];
  curriculumSchemeProgramDropdown?: IProgram[];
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
  curriculumSchemeProgramDropdown?: IProgram[];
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
  programDropdown?: IProgram[];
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
  bos_minors_form: FormInstance;
  handleOnCancel: () => void;
  toggleModalOpen: () => void;
}
