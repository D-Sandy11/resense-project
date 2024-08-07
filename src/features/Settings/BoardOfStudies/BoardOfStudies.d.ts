import { FormInstance } from "antd";

export interface IBoardOfStudies {
  id: string;
  type: string;
  attributes: {
    uid: string;
    name: string;
    code: string;
    faculty_of_study: string;

    sub_faculty_of_study: {
      data: ISubFacultyAttributes[];
    };
    is_deletable: boolean;
    is_editable: boolean;
  };
}

export interface ISubFacultyAttributesData {
  subfaculty_key: string;
  is_disable?: boolean;
  label?: string;
}

export interface ISubFacultyAttributes {
  id: string;
  type: string;
  attributes: ISubFacultyAttributesData;
}

export interface IBoardOfStudiesModalBody {
  formName: string;
  form: FormInstance;
  isDeleteAction: boolean;
}

export interface IBoardOfStudiesComponentProps {
  form: FormInstance;
  isModalOpen: boolean;
  dataSource: IBoardOfStudies[];
  toggleModalOpen: () => void;
  handleFormSubmit: () => void;
  handleOnCancel: () => void;
}
