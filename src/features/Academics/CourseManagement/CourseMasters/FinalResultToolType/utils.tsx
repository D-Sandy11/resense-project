import ResultToolTypeActionPopOver from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/containers/ResultToolTypeActionPopOver";

import translator from "@/i18n/translator";

import {
  IResultToolTypeType,
  IResultToolTypeData,
  IResultToolTypeColumns,
} from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";
import { DELETE, EDIT } from "@/features/Academics/CourseManagement/constants";
// import { RIGHT } from "@/shared/CustomColumnSelector/constants";

export const updatedInitialValues = (resultToolTypeData: IResultToolTypeType | undefined) => ({
  name: resultToolTypeData?.name,
});

export const categoryColumns: () => IResultToolTypeColumns[] = () => [
  {
    title: translator("courseMaster.result_tool_type.result_tool_type"),
    dataIndex: ["attributes", "name"],
    key: "result_tool_type",
  },
  {
    title: translator("courseMaster.action"),
    dataIndex: "action",
    key: "action",
    render: (_: string, record: IResultToolTypeData) => <ResultToolTypeActionPopOver item={record} />,
  },
];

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

export const tableColumns = [
  {
    title: "Final Result Tool Types",
    dataIndex: ["name"],
    key: "name",
    fixed: "left",
    width: 150,
    checked: true,
    visibility: "freeze",
    render: (text: string) => text || "_",
  },
];
