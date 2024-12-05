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

export interface IUpdateCampusResponse {
  data?: IResponseFormat | void;
  error?: unknown;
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

export interface IOrganisationAttributes {
  starting_academic_year?: string;
  update_establishment_year_upto?: string;
  establishment_year?: string;
  [key: string]: string | number | boolean | undefined | object;
}

export interface OrganisationData {
  id: string;
  type: string;
  attributes: IOrganisationAttributes;
}

export interface OrganisationResponse {
  success: boolean;
  data: OrganisationData;
}

export interface QueryData {
  status: "fulfilled" | "pending" | "rejected"; // Enforce known statuses
  data?: OrganisationResponse;
}

type Queries = Record<string, QueryData>;
