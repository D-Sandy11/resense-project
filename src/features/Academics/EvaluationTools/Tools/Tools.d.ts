import { FormInstance } from "antd";

export interface IToolAttributes {
  uid: string;
  edu_level: string;
  tool_name: string;
  tool_dependency: string;
  assessment_level?: string;
  co_attaint_applicability?: string;
  publish: string;
  end_exam_tool?: string;
  tool_assessment_method?: string | string[];
  choose_methods?: {
    tool: string;
  };
  dependent_tools?: object;
  is_active?: boolean;
  is_co_attaint_applicability_editable?: boolean;
  is_assessment_level_editable?: boolean;
}

export interface IApiToolResponse {
  data: IToolResponse[];
  message: string;
}

export interface IHandleEditApiResponse {
  data?: IResponseData;
  message: string;
}

interface IDeleteToolResponse {
  success: boolean;
  errors: object;
  message: string;
  data: IToolAttributes;
}

export interface IResponseData {
  success: boolean;
  data: IToolAttributes;
}

export interface IToolResponse {
  id: number;
  type: string;
  attributes: IToolAttributes;
}

export interface IToolColumns {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  sorter?:
    | boolean
    | CompareFn<IToolResponse>
    | { compare?: CompareFn<IToolResponse> | undefined; multiple?: number | undefined }
    | undefined;
  width?: number;
  checked?: boolean;
  filters?: { text: string; value: string }[];
  render?: (item: IToolResponse) => JSX.Element | string | undefined;
  onFilter?: (value: boolean | Key, record: IToolResponse) => boolean;
}

export interface IToolsActionPopoverContainer {
  item: IToolResponse;
  actionList: IAction[];
}

export interface IParamsData {
  edu_level: string;
  is_active?: boolean;
}

export interface IToolsComponent {
  activeData?: IApiToolResponse.data | undefined;
  inactiveData?: IApiToolResponse.data | undefined;
  toggleModalOpen: () => void;
  handleOnCancel: () => void;
  form: FormInstance;
  isModalOpen?: boolean;
  formName?: string;
  eduLevels: Array;
  selectedEduLevel?: string;
  handleEduLevelChange: (value: string, label: IValueLabel) => void;
  chooseMethodValues?: IFetchToolsListResponse;
  selectedEduLevelLabel?: string;
  setSelectedEduLevel: function;
  handleFormSubmit?: function;
  lengthOfActiveToolsList?: number;
  lengthOfInActiveToolsList?: number;
  activeToolsIsLoading: boolean;
  inactiveToolsIsLoading: boolean;
  transformToolData?: function;
}

export interface IActiveToolsComponent {
  data?: IApiToolResponse.data | undefined;
  isLoading?: boolean;
  toggleModalOpen: () => void;
  handleOnCancel: () => void;
  handleFormSubmit: function;
  selectedEduLevel?: string;
  selectedEduLevelLabel?: string;
  form: FormInstance;
  isModalOpen?: boolean;
  formName?: string;
  title: string;
  chooseMethodValues?: IFetchToolsListResponse;
  length?: number;
  currentPage: number;
  setCurrentPage: (number) => void;
  pageSize: number;
  setPageSize: (number) => void;
  handleTableChange: (
    pagination: { current?: number; pageSize?: number },
    newFilters: Record<string, string[]>,
  ) => void;
  handleOnSearch: (value: string) => void;
  isLoading: boolean;
  transformToolData?: function;
}

export interface IInactiveToolsComponent {
  data?: IApiToolResponse.data | undefined;
}

export interface IActiveToolsContainer {
  data?: IApiToolResponse.data | undefined;
  title: string;
  chooseMethodValues?: IFetchToolsListResponse;
  handleFormSubmit: function;
  toggleModalOpen: () => void;
  isModalOpen?: boolean;
  handleOnCancel: () => void;
  selectedEduLevel?: string;
  selectedEduLevelLabel?: string;
  handleEduLevelChange: function;
  length?: number;
  form: FormInstance;
  isLoading: boolean;
  transformToolData?: function;
}

export interface ItoolsModalBody {
  formName: string;
  isDeleteAction: boolean;
  title?: string;
  data?: IApiToolResponse.data | undefined;
  form: FormInstance;
  handleFormSubmit?: function;
  toolDependencyValue?: string;
  toolDependencyLabel?: string;
  initialValues?: IToolFormValues;
  chooseMethodValues?: IFetchToolsListResponse;
  selectedEduLevel?: string;
  selectedEduLevelLabel?: string;
  toolName?: string;
  eduLevelOnEdit?: string;
  transformToolData?: function;
  isActivateAction?: boolean;
  isDeactivateAction?: boolean;
  showTools?: IToolAttributes;
}

interface IDropdownOption {
  value: string;
  label: string;
}

interface IFetchToolsListResponse {
  success: boolean;
  data: {
    tools_data_list: IDropdownOption[];
    tool_assessment_method_list: IDropdownOption[];
    edu_levels_list: IDropdownOption[];
  };
  message: string;
}
interface IDependentToolComponent {
  uid?: string;
  label: string;
  is_removable?: boolean;
}

interface IEduLevel {
  value: string;
  label: string;
}

interface IData {
  edu_levels_list: IEduLevel[];
}

interface IEduLevelResponse {
  success: boolean;
  data: IData;
  message: string;
}

// Define the structure for the tool assessment method item
export interface IToolAssessmentMethod {
  label: string;
  value: string;
}

// Define the structure for chooseMethodValues data
export interface IChooseMethodValues {
  data: {
    tool_assessment_method_list: IToolAssessmentMethod[];
  };
}

// Interface for the form values (including partial, since not all fields are required)
export interface IToolFormValues {
  tool_name?: string | undefined;
  edu_level?: string;
  tool_dependency?: string;
  assessment_level?: string;
  publish?: string;
  co_attaint_applicability?: string;
  end_exam_tool?: string | undefined;
  tool_assessment_method?: string | undefined | string[];
  choose_methods?: object | string[] | string; // Adjusted to match the object structure in the request
  dependent_tools?: object | string[] | { [key: string]: { name: string; is_removable: boolean } } | undefined;
  is_co_attaint_applicability_editable?: boolean;
  is_assessment_level_editable?: boolean;
}

export interface IToolAttributes extends IToolFormValues {
  uid: string;
  is_active?: boolean;
  is_deleteable?: boolean;
}

export interface IToolsCreateValues {
  tool: {
    tool_name: string;
    edu_level: string;
    tool_dependency: string;
    assessment_level: string;
    publish: string;
    co_attaint_applicability: string;
    end_exam_tool: string;
    tool_assessment_method: string;
    choose_methods: object;
    dependent_tools: object;
    is_active?: boolean;
  };
}

export interface IFilterValues {
  column: string;
  value: string[];
}

export interface IValueLabel {
  value: string;
  label: string;
}

export interface IGetTool {
  success: boolean;
  data: IToolResponse;
  message: string;
}
