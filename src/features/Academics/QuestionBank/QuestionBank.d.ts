/* eslint-disable @typescript-eslint/no-explicit-any */

import { FormInstance } from "antd";
export interface IDropdownValues {
  value: string;
  label: string;
}

export interface IQuestionBankApiResponse {
  success: true;
  data: IQuestionBankApiResponseData[];
  count: number;
  message: string;
}

export interface IQuestionBankShowApiResponse {
  success: true;
  data: IQuestionBankApiResponseData;
  message: string;
}
export interface IQuestionBankApiResponseData {
  id: string;
  type: string;
  attributes: IQuestionBankApiCreateResponse;
}

export interface IQuestionBankApiResponseAttributes {
  id?: string;
  uid?: string;
  question_type: string | undefined;
  difficulty_level: string | undefined;
  difficulty_level_uid: string | undefined;
  question: string | undefined;
  author?: string | undefined;
  correct_answer: string[] | undefined;
  options: { [key: string]: string } | undefined;
}

export interface IFetchQuestionBankRequest {
  uid: string | undefined;
}

export interface IParamsData {
  searchValue: string;
  currentPage: number;
  pageSize: number;
  filterString: string;
}

export interface IFilterValues {
  column: string;
  value: string[];
}

export interface IQuestionBankApiEditRequest {
  id: string;
  data: IQuestionBankEditApiRequestData;
}
export interface IQuestionBankEditApiRequestData {
  question_bank: {
    parent_question?: {
      question?: string | undefined;
    };
    difficulty_level_uid?: string | undefined;
    question_type?: string | undefined;
    correct_answer?: string[] | undefined;
    question?: string | undefined;
    options?: { [key: string]: string } | undefined;
    sub_questions?: ISubQuestion[];
  };
}

export interface IQuestionBankApiRequestData {
  question_bank: {
    difficulty_level_uid?: string | undefined;
    question_type: string | undefined;
    correct_answer?: string[] | undefined;
    question: string | undefined;
    options?: { [key: string]: string } | undefined;
    sub_questions?: ISubQuestion[];
  };
}

export interface ISubQuestion {
  uid?: string;
  difficulty_level_uid: string | undefined;
  question_type: string;
  correct_answer?: string[] | undefined;
  question: string | undefined;
  options?: { [key: string]: string } | undefined;
}

export interface IQuestionBankMutationResponse {
  data?: {
    data: IQuestionBankApiResponseData;
    message: string;
    success: boolean;
  } | void;
  error?: unknown;
}

export interface IQuestionBankApiCreateResponse {
  uid?: string;
  difficulty_level?: string;
  difficulty_level_uid: string | undefined;
  question_type: string | undefined;
  correct_answer: string[] | undefined;
  question: string | undefined;
  options: { [key: string]: string } | undefined;
  sub_questions?: ISubQuestion[];
}

export interface IQuestionBankComponent {
  isModalOpen: boolan;
  handleCreateClick: () => void;
  handleOnCancel: () => void;
  questionBankList: IQuestionBankApiResponseData[] | [];
  questionBankDropdownList: IQuestionBankDropdownApiResponse.data;
  questionBankCount: number;
  onDropdownChange: (string) => void;
  form: FormInstance;
  handleOnSubmitForm: (IQuestionBankApiCreateResponse) => void;
  isLoading: boolean;
  handleOnSearch: (values: string) => void;
  handleTableChange: (
    pagination: { current: number; pageSize: number },
    filters: Record<string, string[]>,
    sorter: { field: string[]; order: string },
  ) => void;
  setCurrentPage: (values: number) => void;
  setPageSize: (values: number) => void;
  filteredColumns: IColumn[];
  selectedRowKeys: React.Key[];
  onSelectChange: (keys: React.Key[]) => void;
  pageSize: number;
  options: { [key: string]: string } | undefined;

  handleRadioChange: (e: RadioChangeEvent) => void;
  questionType: string;
  handleCheckBoxChange: (selectedKey: string[]) => void;
  handleAddOptions: () => void;
  handleOptionChange: (key: string, value: string) => void;
  isSubModalOpen: boolean;
  handleOnCancelSubModal: () => void;
  toggleSubModal: () => void;
  handleAddSubQuestion: () => void;
  handleEditSubQuestion: (index: number) => void;
  handleSubModalSubmit: (subQuestionData: ISubQuestion) => void;
  subQuestions: ISubQuestion[];
  editingIndex: number | null;
  comprehensive_question_form: FormInstance;
  handleSubQuestionType: (values: string) => void;
  subQuestionType: string;
  subOptions: { [key: string]: string };
  handleDeleteSubQuestion: (indexToDelete: number) => void;
  handleButtonClick: () => void;
  handleRemoveOption: (string) => void;
  handleSetOptions: (string) => void;
}

export interface IQuestionBankDropdownApiResponse {
  success: true;
  data: any;
  message: string;
}

export interface IFecthDropDown {
  difficulty_level: IDropdownValues[];
  question_types: IDropdownValues[];
}
export interface IQuestionTypeModalBody {
  questionBankDropdownList: IQuestionBankDropdownApiResponse.data;
  questionTypes: IDropdownValues[];
  onDropdownChange: (string) => void;
  form: FormInstance;
  handleOnSubmitForm: (IQuestionBankApiCreateResponse) => void;
  options: { [key: string]: string } | undefined;
  handleRadioChange: (e: RadioChangeEvent) => void;
  questionType: string;
  handleCheckBoxChange: (selectedKey: string[]) => void;
  handleAddOptions: () => void;
  handleOptionChange: (key: string, value: string) => void;
  isDeleteAction: boolean;
  isSubModalOpen: boolean;
  toggleSubModal: () => void;
  handleOnCancelSubModal: () => void;
  handleButtonClick: () => void;
  handleAddSubQuestion: () => void;
  handleEditSubQuestion: (index: number) => void;
  handleSubModalSubmit: (subQuestionData: ISubQuestion) => void;
  subQuestions: ISubQuestion[];
  editingIndex: number | null;
  comprehensive_question_form: FormInstance;
  handleSubQuestionType: (values: string) => void;
  subQuestionType: string;
  subOptions: { [key: string]: string };
  handleDeleteSubQuestion: (indexToDelete: number) => void;
  handleRemoveOption: (string) => void;
  handleSetOptions: (string) => void;
}

export interface IQuestionBankModalBody {
  isComprehensiveQuestion: boolean;
  form: FormInstance;
  formName: string;
  difficultyLevel: IDropdownValues[] | undefined;
  handleOnSubmitForm: (IQuestionBankApiCreateResponse) => void;
  options: { [key: string]: string } | undefined;
  handleRadioChange: (e: RadioChangeEvent) => void;
  questionType: string;
  handleCheckBoxChange: (selectedKey: string[]) => void;
  handleAddOptions?: () => void;
  handleOptionChange?: (key: string, value: string) => void;
  isDeleteAction: boolean;
  initialValues: IQuestionBankApiCreateResponse | ISubQuestion;
  OpenDifficultyModel?: () => void;
  isSubModalOpen?: boolean;
  toggleSubModal?: () => void;
  handleOnCancelSubModal?: () => void;
  handleButtonClick: () => void;
  handleSetOptions?: (string) => void;
  handleRemoveOption: (string) => void;
  questionTypes?: IDropdownValues[];
}

export interface IComprehensiveQuestionModalBody {
  form: FormInstance;
  formName: string;
  difficultyLevel: IDropdownValues[] | undefined;
  handleOnSubmitForm: (IQuestionBankApiCreateResponse) => void;
  handleRadioChange: (e: RadioChangeEvent) => void;
  handleCheckBoxChange: (selectedKey: string[]) => void;
  handleAddOptions?: () => void;
  handleOptionChange?: (key: string, value: string) => void;
  isDeleteAction: boolean;
  initialValues: IQuestionBankApiCreateResponse;
  OpenDifficultyModel?: () => void;
  questionTypes: IDropdownValues[];
  isSubModalOpen: boolean;
  handleOnCancelSubModal: () => void;
  toggleSubModal: () => void;
  handleAddSubQuestion: () => void;
  handleEditSubQuestion: (index: number) => void;
  handleSubModalSubmit: (subQuestionData: ISubQuestion) => void;
  subQuestions: ISubQuestion[];
  editingIndex: number | null;
  comprehensive_question_form: FormInstance;
  handleSubQuestionType: (values: string) => void;
  subQuestionType: string;
  subOptions: { [key: string]: string };
  handleDeleteSubQuestion: (indexToDelete: number) => void;
  handleButtonClick: () => void;
  handleSetOptions?: (string) => void;
  options?: { [key: string]: string } | undefined;
  handleRemoveOption: (string) => void;
}

export interface IQuestionBankColumns {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  sorter?: boolean;
  width?: number;
  checked?: boolean;
  filters?: { text: string; value: string }[];
  render?: unknown;
  visibility?: "default" | "freeze" | "selectable";
}

export interface IDifficultyLevelApiResponse {
  success: true;
  data: IDifficultyLevelApiResponseData[];
  message: string;
}

export interface IDifficultyLevelApiResponseData {
  id: string;
  type: string;
  attributes: IDifficultyLevelApiResponseAttributes;
}

export interface IDifficultyLevelApiResponseAttributes {
  uid: string;
  name: string;
  is_deletable: boolean;
}

export interface IDifficultyLevelComponenet {
  form: FormInstance;
  isModalOpen: boolean;
  dataSource: IDifficultyLevelApiResponseData[];
  isLoading: boolean;
  toggleModalOpen: () => void;
  handleOnSubmit: (values: IDifficultyLevelApiResponseAttributes) => void;
  handleOnCancel: () => void;
}

export interface IDifficultyLevelModalBody {
  formName: string;
  isDeleteAction: boolean;
  form: FormInstance;
  handleOnSubmit: (values: IDifficultyLevelApiResponseAttributes) => void;
  initialValues: IDifficultyLevelApiResponseAttributes;
}

export interface IDifficultyLevelApiRequestData {
  difficulty_level: {
    name: string;
  };
}

export interface ICreateDifficultyLevelApiResponse {
  success: true;
  data: IDifficultyLevelApiResponseData;
  message: string;
}
export interface IOption {
  value: string;
  label: string;
}
export interface IQuestionTypeListResponse {
  success: boolean;
  data: { question_types: IOption[] };
  message: string;
}

export interface IQuestionTypeListRequest {
  value: string[];
}
