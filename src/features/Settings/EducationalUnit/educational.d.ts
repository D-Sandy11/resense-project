import { FormInstance } from "antd";
import { ILabelValueProps } from "../Campuses/campuses";

import { ILabelValueProps } from "../Campuses/campuses";

export interface IEducationalData {
  name: string;
  code: string;
  edu_unit_type?: string;
  establishment_year: string;
  campus_uid?: string;
}

export interface IRemovableUnitResponse {
  success: boolean;
  errors: {
    base: string;
  };
}

export interface IEducationalUnitComponent {
  isModalOpen: boolean;
  handleCreateClick: () => void;
  handleOnCancel: () => void;
  formik?: FormikProps<FormData>;
  educationalUnitList: IEducationalUnitResponse[];
  isLoading: boolean;
  form: FormInstance;
  campusList: ILabelValueProps[];
  onCampusSelect: (val: string) => void;
  establishmentYearOptions: ILabelValueProps[];
  selectedCampus: string;
  handleOnSubmit: (values: ICourseCategoryType) => void;
  formName: string;
  handleCampusChange: (e: string) => void;
  handleOnSearch: (e: string) => void;
}

export interface IEducationalUnitModal {
  formik?: FormikProps<FormData>;
  form: FormInstance;
  formName: string;
  handleOnSubmit: (values: ICourseCategoryType) => void;
  isDeleteAction?: boolean;
  isEditAction?: boolean;
  orgName?: string;
  campusList: ILabelValueProps[];
  establishmentYearList: ILabelValueProps[];
  handleCampusChange: (e: string) => void;
  deleteEducationalUnitName?: string;
  isUnitRemovable?: boolean;
}

export interface IEducationalUnitActionPopOverContainer {
  item: IEducationalUnitResponse;
}
export interface IColumn {
  title: string;
  dataIndex?: string | string[];
  visibility?: string;
  checked?: boolean;
  width?: number | string;
  key: string;
  render?: (item: IEducationalUnitResponse) => JSX.Element;
}

export interface IAttributes {
  campus_uid: string | null;
  code: string;
  edu_unit_type: string;
  establishment_year: string | null;
  is_deletable: boolean;
  is_editable: boolean;
  is_removable?: boolean;
  name: string;
  uid: string;
  update_establishment_year_upto: string | null;
}

//Response
export interface IEducationalUnitResponse {
  id: string;
  type: string;
  attributes: IAttributes;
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
