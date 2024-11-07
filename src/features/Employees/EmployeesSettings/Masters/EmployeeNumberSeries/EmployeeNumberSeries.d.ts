export interface IEmployeeNumberSeriesComponent {
  form: FormInstance;
  toggleModalOpen: () => void;
  isModalOpen: boolean;
  handleOnCancel: () => void;
  handleFormSubmit: (values: ICreateEmployeeNumberSeriesRequest) => void;
  handleOnSearch?: (value: string) => void;
  employeeNumberSeriesData: IEmployeeNumberSeriesResponse[];

  length?: number;
  currentPage: number;
  setCurrentPage: (number) => void;
  pageSize: number;
  setPageSize: (number) => void;
  handleTableChange: (pagination: { current?: number; pageSize?: number }) => void;
  handleOnSearch: (value: string) => void;
}

export interface IEmployeeNumberSeriesColumns {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  width?: number;
  render?: (item: IEmployeeNumberSeriesResponse) => JSX.Element | string | undefined;
}

export interface IEmployeeNumberSeriesResponse {
  id: string;
  type: string;
  attributes: IEmployeeNumberSeriesAttributes;
}

export interface IEmployeeNumberSeriesAttributes {
  uid: string;
  name: string;
  prefix: string;
  no_of_digits: number;
  next_number: string;
  next_preview: string;
  status: string;
  description: string;
  is_deleteable: boolean;
}

export interface IEmployeeNumberSeriesModalBody {
  form: FormInstance;
  formName: string;
  handleFormSubmit: (values: ICreateEmployeeNumberSeriesRequest) => void;
  isDeleteAction?: boolean;
  isEditAction?: boolean;
  //   TODO ======= initial values bharaychet
  initialValues?: IEmployeeNumberSeriesAttributes;
  title: string;
}

export interface ICreateEmployeeNumberSeriesRequest {
  name: string;
  prefix: string;
  no_of_digits: number;
  next_number: string;
  status: string; // Assuming status is either Active or Inactive
  description?: string; // Optional field
}

export interface IEmployeeNumberSeriesResponse {
  id: string;
  type: string;
  attributes: IEmployeeNumberSeriesAttributes;
}

export interface IErrorResponse {
  status: number;
  data: Record<string, string[] | string>;
}

export interface IEmployeeNumberSeriesResponseData {
  success: boolean;
  error?: IErrorResponse;
  data: IEmployeeNumberSeriesResponse;
  message: string;
}

export interface IEmployeeNumberSeriesFetchData {
  success: boolean;
  data: IEmployeeNumberSeriesResponse[];
  message: string;
}

export interface IEmployeeNumberSeriesSingleFetch {
  success: boolean;
  data: IEmployeeNumberSeriesResponse;
  error?: IErrorResponse;
  message: string;
}

export interface IEmployeeNumberSeriesActionPopoverContainer {
  item: IEmployeeNumberSeriesResponse;
  actionList: IAction[];
}
