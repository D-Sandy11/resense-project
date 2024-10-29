import React from "react";

import CourseCategoryActionPopOver from "./containers/GeneralSessionActionPopOver";

import { RIGHT } from "@/shared/CustomColumnSelector/constants";
import translator from "@/i18n/translator";

import { EDIT, DELETE } from "./constants";
import { IResponseData, IGeneralSessionColumns } from "./GeneralSession";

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

export const categoryColumns: () => IGeneralSessionColumns[] = () => [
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
    render: (_: string, record: IResponseData) => React.createElement(CourseCategoryActionPopOver, { item: record }),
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

export const remarkColumn = {
  title: translator("timetable.bulkModal.remark"),
  dataIndex: ["remark"],
  key: "remarks",
  fixed: "right",
  render: (text: string[] | string) => {
    if (Array.isArray(text)) {
      return text.length > 0 ? text.join(", ") : "_";
    }
    return text || "_";
  },
};

export const instructionsList = [
  translator("timetable.modal.instructionsList1"),
  translator("timetable.modal.instructionsList2"),
];

export const VALIDATE_START_WITH_NUMBER = /^[0-9]/;
