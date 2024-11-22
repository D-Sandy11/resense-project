import { FormInstance } from "antd";

export interface IEducationalData {
  name: string;
  code: string;
}

export interface IEducationalUnitComponent {
  isModalOpen: boolean;
  handleCreateClick: () => void;
  handleOnCancel: () => void;
  formik?: FormikProps<FormData>;
  educationalUnitList: IEducationalUnitResponse[];
  isLoading: boolean;
  form: FormInstance;
  handleOnSubmit: (values: ICourseCategoryType) => void;
  initialValues: { name: string; code: string };
}

export interface IEducationalUnitModal {
  formik?: FormikProps<FormData>;
  form: FormInstance;
  formName: string;
  handleOnSubmit: (values: ICourseCategoryType) => void;
  initialValues: IEducationalData | undefined;
  isDeleteAction?: boolean;
  orgName?: string;
}

export interface IEducationalUnitActionPopOverContainer {
  item: IEducationalUnitResponse;
}

export interface IColumn {
  title: string;
  dataIndex?: string | string[];
  key: string;
  render?: (item: IEducationalUnitResponse) => JSX.Element;
}

//Response
export interface IEducationalUnitResponse {
  id: string;
  type: string;
  attributes: {
    establishment_year: string;
    update_establishment_year_upto: string | null;
    uid: string;
    name: string;
    code: string;
    is_removable?: boolean;
  };
}

export interface IEducationalUnitApiResponse {
  success: boolean;
  data: IEducationalUnitResponse[];
  message: string;
}

export interface IEducationalUnitShowResponse {
  success: boolean;
  data: IEducationalUnitResponse;
  message: string;
}

export interface IEducationalUnitResponseData {
  data?: {
    data: IEducationalUnitResponse;
    message: string;
    success: boolean;
  } | void;
  error?: unknown;
}

//Request
export interface IEducationalRequestData {
  educational_unit: IEducationalData;
}

export interface ICampusesRequestData {
  name: string;
  code: string;
  establishment_year: string;
  edu_unit_type: string;
}
