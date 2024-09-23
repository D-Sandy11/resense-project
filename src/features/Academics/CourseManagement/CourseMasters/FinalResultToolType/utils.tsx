import ResultToolTypeActionPopOver from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/containers/ResultToolTypeActionPopOver";

import translator from "@/i18n/translator";

import {
  IResultToolTypeType,
  IResultToolTypeData,
  IResultToolTypeColumns,
} from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";
import { DELETE, EDIT } from "@/features/Academics/CourseManagement/constants";
import { RIGHT } from "@/shared/CustomColumnSelector/constants";

export const updatedInitialValues = (resultToolTypeData: IResultToolTypeType | undefined) => ({
  name: resultToolTypeData?.name,
});

const onCellStyle = (minWidth: number) => ({
  onCell: () => ({
    style: {
      minWidth: minWidth,
    },
  }),
});

export const categoryColumns: () => IResultToolTypeColumns[] = () => [
  {
    title: translator("courseMaster.result_tool_type.result_tool_type"),
    dataIndex: ["attributes", "name"],
    key: "result_tool_type",
    ...onCellStyle(980),
  },
  {
    title: translator("courseMaster.action"),
    dataIndex: "action",
    key: "action",
    fixed: RIGHT,
    ...onCellStyle(60),
    render: (_: string, record: IResultToolTypeData) => <ResultToolTypeActionPopOver item={record} />,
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
