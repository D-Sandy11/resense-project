export interface IAttributes {
  uid: string;
  name: string;
  code: string;
  edu_unit_type: string;
  establishment_year: string;
  campus_uid: string | null;
  update_establishment_year_upto: string | null;
  is_editable: boolean;
  is_deletable: boolean;
  is_removable: boolean;
}

export interface ICampusDataFormat {
  id: string;
  type: string;
  attributes: IAttributes;
}

export interface IResponseFormat {
  success: boolean;
  data: ICampusDataFormat[];
  message: string;
}

export interface ICampusResponseFormat {
  data: IResponseFormat;
}

export interface ILabelValueProps {
  label: string;
  value: string;
}

export interface ICampusActionPopOverProps {
  item: ICampusDataFormat;
}

export interface ICampusActionValues {
  name: string;
  code: string;
  establishment_year: string;
}

export interface IEducationalUnitComponent {
  form: FormInstance;
  formName: string;
  isDeleteAction: boolean;
  establishmentYearOptions: ILabelValueProps[];
  handleOnSubmit: (values: ICourseCategoryType) => void;
  deleteModalName?: string;
}

export interface ICampusContainerProps {
  isModalOpen: boolean;
  toggleCreateModal: () => void;
  handleOnCancel: () => void;
  educationalUnitList: IEducationalUnitResponse[] | ICampusResponseFormat[] | [];
  isLoading: boolean;
  form: FormInstance;
}

export interface ICampusModalProps {
  form: FormInstance;
  formName: string;
  toggleModal: () => void;
}

export interface IColumn {
  title: string;
  dataIndex?: string | string[];
  key: string;
  render?: (item: ICampusActionPopOverProps) => JSX.Element;
}
