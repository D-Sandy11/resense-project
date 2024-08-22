/* eslint-disable @typescript-eslint/no-explicit-any */

import { FormInstance } from "antd";
export interface IDropdownValues {
  value: string;
  label: string;
}

export interface IQuestionBankApiResponse {
  success: true;
  data: IQuestionBankApiResponseData[];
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
  attributes: IQuestionBankApiResponseAttributes;
}
export interface IQuestionBankApiResponseAttributes {
  id: string;
  uid: string;
  question_type?: string;
  difficulty_level?: string;
  difficulty_level_uid?: string;
  question?: string;
  author?: string;
  correct_answer?: string[];
  options?: { [key: string]: string };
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
  data: IQuestionBankApiRequestData;
}
export interface IQuestionBankApiRequestData {
  question_bank: {
    difficulty_level_uid: string;
    question_type: string;
    correct_answer: string[];
    question: string;
    options: { [key: string]: string };
  };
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
  difficulty_level_uid: string;
  question_type: string;
  correct_answer: string[];
  question: string;
  options: { [key: string]: string };
}

export interface IQuestionBankComponent {
  isModalOpen: boolan;
  handleCreateClick: () => void;
  handleOnCancel: () => void;
  isStep1: boolean;
  questionBankList: IQuestionBankApiResponseData[] | [];
  questionBankDropdownList: IQuestionBankDropdownApiResponse.data;
  onDropdownChange: (string) => void;
  handleSelectChange: () => void;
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
  options: Record<string, string>;
  handleRadioChange: (e: RadioChangeEvent) => void;
  questionType: string;
  handleCheckBoxChange: (selectedKey: string[]) => void;
  handleAddOptions: () => void;
  handleOptionChange: (key: string, value: string) => void;
}

export interface IQuestionBankDropdownApiResponse {
  success: true;
  data: any; //IEmployeesDropdownApiResponseData; //TODO: doing afterwards
  message: string;
}

export interface IQuestionTypeModalBody {
  questionTypes: IDropdownValues[];
  onDropdownChange: (string) => void;
  handleSelectChange: () => void;
}

export interface IQuestionBankModalBody {
  form: FormInstance;
  formName: string;
  difficultyLevel: IDropdownValues[];
  handleOnSubmitForm: (IQuestionBankApiCreateResponse) => void;
  options: Record<string, string>;
  handleRadioChange: (e: RadioChangeEvent) => void;
  questionType: string;
  handleCheckBoxChange: (selectedKey: string[]) => void;
  handleAddOptions: () => void;
  handleOptionChange: (key: string, value: string) => void;
  isDeleteAction: boolean;
  initialValues: IQuestionBankApiResponseAttributes;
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
