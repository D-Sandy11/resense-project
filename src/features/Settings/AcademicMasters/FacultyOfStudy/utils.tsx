import * as Yup from "yup";

import ActionPopover from "@/features/Settings/AcademicMasters/FacultyOfStudy/containers/ActionPopover";
import { AntdTag } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

import {
  IFacultyData,
  IfacultyAndSubFacultyDetails,
  ISubFacultyAttributes,
} from "@/features/Settings/AcademicMasters/FacultyOfStudy/faculty";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";
import { DELETE, EDIT } from "@/features/Settings/constants";
import { nameRegx } from "@/utils/constants/validateConstant";

export const facultyInitialValues: IfacultyAndSubFacultyDetails = {
  facultyOfStudy: "",
  subFacultyOfStudy: [],
};

export const updateFacultyInitialValues = (name: string, subFacultyOfStudy: string[]) => {
  return { facultyOfStudy: name, subFacultyOfStudy: subFacultyOfStudy };
};

export const validationSchema = Yup.object({
  facultyOfStudy: Yup.string()
    .matches(nameRegx, "settings.academicMasters.facultyOfStudy.alphatbetsRequired")
    .min(3, "settings.academicMasters.facultyOfStudy.minCharactersRequired")
    .max(20, "settings.academicMasters.facultyOfStudy.maxCharactersRequired")
    .required("settings.academicMasters.facultyOfStudy.facultyRequired"),
  subFacultyOfStudy: Yup.array()
    .of(Yup.string())
    .min(1, "settings.academicMasters.facultyOfStudy.subFacultyMinRequired")
    .required("settings.academicMasters.facultyOfStudy.subFacultyRequired"),
});

//Faculty actoion list
export const facultyActionList: Array<IAction> = [
  {
    key: EDIT,
    value: "modal.edit",
    modalTitle: "settings.academicMasters.facultyOfStudy.editTitle",
  },
  {
    key: DELETE,
    value: "modal.delete",
    modalTitle: "settings.academicMasters.facultyOfStudy.deleteTitle",
  },
];

//Faculty columns
const facultyColumns = () => [
  {
    title: translator("settings.academicMasters.facultyOfStudy.facultyColumn"),
    dataIndex: ["attributes", "name"],
    key: "facultyOfStudy",
  },
  {
    title: translator("settings.academicMasters.facultyOfStudy.subFacultyColumn"),
    dataIndex: ["attributes", "sub_faculties"],
    key: "subFacultyOfStudy",
    render: (record: { data: ISubFacultyAttributes[] }) =>
      record?.data?.map((subFaculty, index) => <AntdTag key={index}>{subFaculty.attributes?.label}</AntdTag>),
  },
  {
    title: translator("settings.academicMasters.facultyOfStudy.actionColumn"),
    key: "action",
    render: (item: IFacultyData) => <ActionPopover item={item.attributes} />,
  },
];

export default facultyColumns;
