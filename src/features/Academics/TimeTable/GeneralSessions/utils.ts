import { EDIT, DELETE } from "./constants";
import translator from "@/i18n/translator";
import { RIGHT } from "@/shared/CustomColumnSelector/constants";
import React from "react";
import { ICourseCategoryColumns, ICourseCategoryData } from "./GeneralSession";
import CourseCategoryActionPopOver from "./containers/GeneralSessionActionPopOver";

const onCellStyle = (minWidth: number) => ({
  onCell: () => ({
    style: {
      minWidth: minWidth,
    },
  }),
});

export const generateUID = () => Math.random().toString(36).substr(2, 9);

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

export const updatedInitialValues = (generalSessionData: { name: string }) => ({
  name: generalSessionData?.name,
});

export const initialValue = {
  name: "",
};

export const tableColumns = [
  {
    title: "Name",
    dataIndex: ["name"],
    key: "name",
    fixed: "left",
    width: 150,
    checked: true,
    visibility: "freeze",
    render: (text: string) => text || "_",
  },
];