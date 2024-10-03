import { FormInstance } from "antd";

export interface IBoardOfStudies {
  id?: string;
  type?: string;
  attributes: {
    uid: string;
    name: string | undefined;
    code: string | undefined;
    faculty_of_study_uid: string | undefined;
    faculty_of_study?: string;
    subfaculty_of_study: string[] | undefined;
    is_editable: boolean;
    is_deletable: boolean;
  };
}
export interface IBoardOfStudyType {
  name: string | undefined;
  code: string | undefined;
  faculty_of_study_uid: string | undefined;
  subfaculty_of_study: string[] | undefined | string;
}

export interface IBoardOfStudy {
  board_of_study: IBoardOfStudyType;
}

export interface IBoardOfStudyRequest {
  id: string;
  data: IBoardOfStudy;
}

export interface IBoardOfStudyResponse {
  success: boolean;
  data: IBoardOfStudies[];
  message: string;
}

export interface IShowBoardOfStudyResponse {
  success: boolean;
  data: IBoardOfStudies;
  message: string;
}

export interface IFetchBoardOfStudyRequest {
  uid: string;
}

export interface IDropdownDataResponse {
  data: {
    faculty: IFaculty[];
  };
}
export interface IFaculty {
  value: string;
  label: string;
  sub_faculty: { value: string; label: string }[];
}

export interface IOption {
  value: string;
  label: string;
}
export interface IBoardOfStudiesModalBody {
  formName: string;
  form: FormInstance;
  isDeleteAction: boolean;
  facultyData: IOption[];
  subFacultyData: IOption[];
  handleFacultyChange: (faculty: string) => void;
  handleFormSubmit: (values: IBoardOfStudyType) => void;
  initialValues: IBoardOfStudyType | undefined;
}

export interface IBoardOfStudiesComponentProps {
  form: FormInstance;
  isModalOpen: boolean;
  dataSource: IBoardOfStudies[];
  toggleModalOpen: () => void;
  handleFormSubmit: (values: IBoardOfStudyType) => void;
  handleOnCancel: () => void;
  facultyData: IOption[];
  subFacultyData: IOption[];
  handleFacultyChange: (faculty: string) => void;
}

interface IActionPopoverContainer {
  item: IBoardOfStudies;
}

export interface ISubFacultyListResponse {
  success: boolean;
  data: { sub_faculties: IOption[] };
  message: string;
}

export interface ISubFacultyListRequest {
  value: string[];
}

export interface IBoardOfStudiesColumns {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  width?: number;
  render?: ((_: string, record: IBoardOfStudies) => JSX.Element) | ((subfaculty_of_study: string[]) => JSX.Element);
}
