import { EDIT, DELETE } from "./constants";
import translator from "@/i18n/translator";
import { RIGHT } from "@/shared/CustomColumnSelector/constants";
import CourseCategoryActionPopOver from "@/features/Academics/CourseManagement/CourseMasters/CourseCategory/containers/CourseCategoryActionPopOver";
import React from "react";
import { ICourseCategoryColumns, ICourseCategoryData } from "./GeneralSession";

const onCellStyle = (minWidth: number) => ({
  onCell: () => ({
    style: {
      minWidth: minWidth,
    },
  }),
});

export const programActionList = () => [
  {
    key: EDIT,
    value: "modal.edit",
    modalTitle: "timetable.modal.editModalTitle",
  },
  {
    key: DELETE,
    value: "modal.delete",
    modalTitle: "timetable.modal.deleteModalTitle",
  },
];

export const categoryColumns: () => ICourseCategoryColumns[] = () => [
  {
    title: translator("timetable.coulmnTitle.generalSession"),
    dataIndex: ["attributes", "name"],
    key: "general_session",
    ...onCellStyle(980),
  },
  {
    title: "",
    dataIndex: "action",
    key: "action",
    fixed: RIGHT,
    ...onCellStyle(60),
    render: (_: string, record: ICourseCategoryData) =>
      React.createElement(CourseCategoryActionPopOver, { item: record }),
  },
];

export const data = {
  data: [
    {
      id: "2",
      type: "general_session",
      attributes: {
        uid: "748e5cb3-66a9-4f3a-b55a-cdbbc9957a18",
        name: "java1",
        subfaculty_key: "engineering",
        is_deletable: true,
      },
    },
    {
      id: "3",
      type: "general_session",
      attributes: {
        uid: "aa80bdd5-42f3-458e-afed-6f41f5c242ff",
        name: "SQL",
        subfaculty_key: "engineering",
        is_deletable: true,
      },
    },
    {
      id: "6",
      type: "general_session",
      attributes: {
        uid: "5f8823d6-0071-428c-953d-83fd268af3c4",
        name: "xyz",
        subfaculty_key: "engineering",
        is_deletable: true,
      },
    },
  ],
};
