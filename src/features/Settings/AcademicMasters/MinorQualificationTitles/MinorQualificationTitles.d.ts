import { FormInstance } from "antd";

export interface IMinorQualificationTitlesColumns {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  width?: number;
  render?: (_: string, record: IMinorQualificationAttributes) => JSX.Element | string | undefined;
}

interface IMinorQualificationTitleAttributes {
  uid: string;
  org_uid: string;
  title: string;
  is_deleteable: boolean;
}

export interface IMinorQualificationAttributes {
  id: string;
  type: string;
  attributes: IMinorQualificationTitleAttributes;
}

// Interface for a single Minor Qualification Title response (show single)
interface IMinorQualificationTitleSingleResponse {
  success: boolean;
  data: IMinorQualificationAttributes;
  message: string;
}

interface IMinorQualificationTitleSingleResponse {
  success: boolean;
  data: {
    id: string;
    type: string;
    attributes: IMinorQualificationTitleAttributes;
  };
  message: string;
}

export interface IMinorQualificationTitleMultipleResponse {
  success: boolean;
  data: IMinorQualificationAttributes[];
  message: string;
}

// Interface for creating or updating a Minor Qualification Title

export interface IMinorQualificationTitleDeleteUpdateResponse {
  success: boolean;
  data: IMinorQualificationAttributes;
  message: string;
}

export interface IMinorQualificationTitleBody {
  toggleModalOpen: () => void;
  handleOnDownload?: () => void;
  handleOnCancel: () => void;
  form: FormInstance;
  isModalOpen: boolean;

  qualificationList: IMinorQualificationList[];
  handleAddQualification: () => void;
  handleEditQualification: (
    uid: string,
    updatedFields: {
      title?: string;
    },
  ) => void;
  handleRemoveQualification: (uid: string) => void;
  handleFormSubmit: (values) => void;
  minorQualificationTitles: IMinorQualificationAttributes[];
}

export interface IMinorQualificationTitleModalBody {
  form: FormInstance;
  formName: string;
  isDeleteAction?: boolean;
  isEditAction?: boolean;
  handleFormSubmit: (values) => void;
  initialValues?: IMinorQualificationTitleAttributes;

  qualificationList: IMinorQualificationList[];
  handleAddQualification?: () => void;
  handleEditQualification: (
    uid: string,
    updatedFields: {
      title?: string;
    },
  ) => void;
  handleRemoveQualification?: (uid: string) => void;
  setQualificationList?: function;
}

export interface IMinorQualificationList {
  uid: string;
  title: string;
}

export interface IFormValues {
  [key: string]: string;
}

// Interface for creating or updating a Minor Qualification Title
export interface ICreateMinorQualificationTitle {
  minor_qualification_title: {
    minor_qualification_titles: {
      title: string;
    }[];
  };
}

export interface IQualificationTitle {
  uid: string;
  title: string;
}
