import * as Yup from "yup";

import { AntdTag } from "@/core/AntdWrappers";

import ActionPopoverContainer from "@/features/Settings/Departments/containers/ActionPopoverContainer";

import { IDepartment } from "@/features/Settings/Departments/department";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";

import { EDIT, DELETE, CLOSE_PROGRAM, ACADEMIC, CLOSED_PROGRAM } from "@/features/Settings/constants";

import translator from "@/i18n/translator";

export const departmentColumns: any = () => [
  {
    title: "Department Name",
    dataIndex: ["attributes", "name"],
    key: "departmentName",
  },
  {
    title: "Department Code",
    dataIndex: ["attributes", "code"],
    key: "departmentCode",
  },
  {
    title: "Education Level",
    dataIndex: ["attributes", "edu_levels"],
    key: "eduLevel",
    render: (item: string[]) => item.map((item: string, index: number) => <AntdTag key={index}>{item}</AntdTag>),
  },
  {
    title: "Faculty of Study",
    dataIndex: ["attributes", "faculty_of_study"],
    key: "facultyOfStudy",
  },
  {
    title: "Sub faculty of Study",
    dataIndex: ["attributes", "subfaculty_of_study"],
    key: "facultyOfStudy",
    render: (item: string[]) => item.map((item: string, index: number) => <AntdTag key={index}>{item}</AntdTag>),
  },
  {
    title: "Commencement Year",
    dataIndex: ["attributes", "commencement_year"],
    key: "commencementYear",
  },
  {
    title: "Action",
    key: "action",
    render: (item: IDepartment) => <ActionPopoverContainer item={item} />,
  },
];

export const nonAcaDepartmentColumns: any = () => [
  {
    title: "Department Name",
    dataIndex: ["attributes", "name"],
    key: "departmentName",
  },
  {
    title: "Department Code",
    dataIndex: ["attributes", "code"],
    key: "departmentCode",
  },
  {
    title: "Education Unit",
    dataIndex: ["attributes", "edu_unit_name"],
    key: "eduLevel",
  },
  {
    title: "Action",
    key: "action",
    render: (item: IDepartment) => <ActionPopoverContainer item={item} />,
  },
];

export const createAcademicInitialValues = {
  departmentName: "",
  departmentCode: "",
  eduLevel: "",
  facultyOfStudy: "",
  subFacultyOfStudy: [],
  commencementYear: "",
  eduUnit: "",
};
export const createNonAcademicInitialValues = {
  departmentName: "",
  departmentCode: "",
  eduUnit: "",
};

export const createAcademicValidationSchema = Yup.object().shape({
  departmentName: Yup.string().required("settings.departments.departmentRequired"),
  departmentCode: Yup.string()
    .required("settings.departments.departmentCodeRequired")
    .matches(/^[a-zA-Z0-9]{4}$/, "settings.departments.departmentCodeCharacter"),
  eduLevel: Yup.string().required("settings.departments.eduLevelRequired"),
  facultyOfStudy: Yup.string().required("settings.departments.facultyRequired"),
  subFacultyOfStudy: Yup.array().test(
    "subFacultyOfStudy",
    "settings.departments.subFacultyRequired",
    (subFacultyOfStudy, { parent }) => {
      if (parent.facultyOfStudy) {
        return subFacultyOfStudy && subFacultyOfStudy.length > 0;
      }
      return true;
    },
  ),
  commencementYear: Yup.string().required("settings.departments.commencementYearRequired"),
});

export const createNonAcademicValidationSchema = Yup.object().shape({
  departmentName: Yup.string().required("settings.departments.departmentRequired"),
  departmentCode: Yup.string()
    .required("settings.departments.departmentCodeRequired")
    .matches(/^[a-zA-Z0-9]{4}$/, "settings.departments.departmentCodeCharacter"),
  eduUnit: Yup.string().required("settings.departments.eduUnitRequired"),
});

export const editValidationSchema = (selectedAction: string | undefined, activeView: string) => {
  selectedAction == EDIT
    ? activeView == ACADEMIC
      ? createAcademicValidationSchema
      : createNonAcademicInitialValues
    : selectedAction == CLOSE_PROGRAM
      ? Yup.object().shape({
          closureYear: Yup.string().required("Faculty of Study is required"),
        })
      : Yup.object().shape({});
};

const filterActionList = (data: Array<IAction>, keys: Array<string>) =>
  data.filter((item: IAction) => keys.includes(item.key));

export const handleActionList = (
  setActionList: (value: Array<IAction>) => void,
  has_employee: boolean,
  has_program: boolean,
  type: string,
  departmentStatus: string,
) => {
  if (has_program == false && has_employee == false) {
    if (type == ACADEMIC && departmentStatus !== CLOSED_PROGRAM) {
      return setActionList(filterActionList(programActionList, [EDIT, DELETE, CLOSE_PROGRAM]));
    } else {
      return setActionList(filterActionList(programActionList, [EDIT, DELETE]));
    }
  } else {
    return setActionList(filterActionList(programActionList, [EDIT, CLOSE_PROGRAM]));
  }
};

export const programActionList: Array<IAction> = [
  //export const actionListArray: Array<IAction> = [
  {
    key: EDIT,
    value: "modal.edit",
    modalTitle: translator("settings.departments.editTitle"),
  },
  {
    key: DELETE,
    value: "modal.delete",
    modalTitle: translator("settings.departments.deleteTitle"),
  },
  {
    key: CLOSE_PROGRAM,
    value: "modal.closeProgram",
    modalTitle: translator("settings.departments.closePromgram"),
  },
];
