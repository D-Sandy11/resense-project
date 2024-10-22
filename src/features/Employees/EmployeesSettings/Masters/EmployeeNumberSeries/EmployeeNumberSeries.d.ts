/* eslint-disable @typescript-eslint/no-explicit-any */
export interface IEmployeeNumberSeriesComponent {
  form: FormInstance;
  toggleModalOpen: () => void;
  isModalOpen: boolean;
  handleOnCancel: () => void;
  handleFormSubmit: (values: any) => void;
  handleOnSearch?: (value: string) => void;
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
  digits: number;
  next_number: string;
  next_preview: string;
  status: boolean;
  is_deleteable: boolean;
}

export interface IEmployeeNumberSeriesModalBody {
  form: FormInstance;
  formName: string;
  handleFormSubmit: (values: any) => void;
  isDeleteAction?: boolean;
  isEditAction?: boolean;
  //   TODO ======= initial values bharaychet
  initialValues?: any;
}
