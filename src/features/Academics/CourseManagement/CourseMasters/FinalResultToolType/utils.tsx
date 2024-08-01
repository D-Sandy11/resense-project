import translator from "@/i18n/translator";

import ResultToolTypeActionPopOver from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/containers/ResultToolTypeActionPopOver";

import { DELETE, EDIT } from "@/features/Academics/CourseManagement/constants";

import {
  IResultToolTypeType,
  IResultToolTypeData,
} from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";

export const updatedInitialValues = (resultToolTypeData: IResultToolTypeType | undefined) => ({
  name: resultToolTypeData?.name,
});

export const categoryColumns = () => [
  {
    title: translator("courseMaster.result_tool_type.result_tool_type"),
    dataIndex: ["attributes", "name"],
    key: "result_tool_type",
  },
  {
    title: translator("courseMaster.action"),
    dataIndex: "action",
    key: "action",
    render: (_: string, record: IResultToolTypeData) =>
      record.attributes.is_deletable ? <ResultToolTypeActionPopOver item={record} /> : "",
  },
];

export const initialValue: IResultToolTypeType = {
  name: "",
};

export const programActionList = () => [
  {
    key: EDIT,
    value: "modal.edit",
    modalTitle: "courseMaster.result_tool_type.editModalTitle",
  },
  {
    key: DELETE,
    value: "modal.delete",
    modalTitle: "courseMaster.result_tool_type.deleteModalTitle",
  },
];
