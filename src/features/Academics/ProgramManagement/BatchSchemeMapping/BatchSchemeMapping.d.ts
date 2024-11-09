export interface IBatchSchemeMappingComponent {
  isUniversity: boolean;
  // form: FormInstance;
  toggleModalOpen: () => void;
  isModalOpen: boolean;
  handleOnCancel: () => void;

  eduLevels: Array;
  selectedEduLevel?: string;
  selectedEduLevelLabel?: string;
  handleEduLevelChange: (value: string, label: IValueLabel) => void;
  handleProgramChange: (programUid: string) => void;
  selectedProgram: string;
  programListDropdownData: IValueLabel[];
  batchSchemeMappingData: IBatchSchemeMappingResponseData[];
}

export interface IValueLabel {
  value: string;
  label: string;
}

export interface IBatchSchemeMappingColumns {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  width?: number;
  render?: (item: IBatchSchemeMappingResponseData) => JSX.Element | string | undefined;
  filters?: { text: string; value: string }[];
  onFilter?: (value: boolean | Key, record: IBatchSchemeMappingResponseData) => boolean;
  sorter?:
    | boolean
    | CompareFn<IBatchSchemeMappingResponseData>
    | { compare?: CompareFn<IBatchSchemeMappingResponseData> | undefined; multiple?: number | undefined }
    | undefined;
}

// Interface for individual batch scheme attributes
export interface IBatchSchemeAttributes {
  uid: string;
  edu_level: string;
  is_deletable: boolean;
  is_editable: boolean;
  batch: string;
  program_uid: string;
  scheme_uid: string;
  program_name: string;
  scheme_name: string;
  edu_level: string;
}

// Interface for individual batch scheme item
export interface IBatchSchemeMappingResponseData {
  id: string;
  type: string;
  attributes: IBatchSchemeAttributes;
}

// Interface for the entire API response
export interface IApiBatchSchemeMappingResponse {
  success: boolean;
  data: IBatchSchemeMappingResponseData[];
  message: string;
}

export interface IApiBatchSchemeMappingSingleResponse {
  success: boolean;
  data: IBatchSchemeMappingResponseData;
  message: string;
}

export interface IFetchBatchSchemeParams {
  edu_level: string;
  program_uid: string;
}

export interface IFetchProgramsForBatchSchemeParams {
  edu_level: string;
}

export interface IFetchProgramsResponseData {
  success: boolean;
  data: { programs_list: IValueLabel[] };
  message: string;
}

export interface IBatchSchemeMappingModalBody {
  form: FormInstance;
  formName: string;
  handleFormSubmit: (values: TODO) => void;
  isEditAction: boolean;
  curriculumSchemesDropdownList?: IValueLabel[];
  initialValues?: IBatchSchemeAttributes;
  selectedEduLevel?: string;
}

export interface IBatchSchemeMappingActionPopoverContainer {
  item: IBatchSchemeMappingResponseData;
  actionList: IAction[];
}

export interface IGetCurriculumSchemesPayload {
  edu_level: string;
  program_uid: string;
}

export interface IFetchCurriculumSchemesResponse {
  success: boolean;
  data: { curriculum_schemes_list: IValueLabel[] };
  message: string;
}

export interface IBatchSchemeMappingPayload {
  batch: string;
  edu_level: string;
  program_uid: string;
  scheme_uid: string;
}

export interface IUpdateBatchSchemeMappingPayload {
  uid: string;
  scheme_batch: IBatchSchemeMappingPayload;
}
