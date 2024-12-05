import * as Yup from "yup";

import ActionPopoverContainer from "@/features/Employees/EmployeesSettings/Masters/Designation/containers/ActionPopOverContainer";

import { ColumnsType } from "antd/es/table";
import { DragHandle } from "@/shared/CustomDraggableRowsTable";
import translator from "@/i18n/translator";

import { DELETE, EDIT } from "@/features/Employees/EmployeesSettings/constants";
import { IDataType, IDesignationData } from "@/features/Employees/EmployeesSettings/Masters/employee_masters";

export const CREATE_DESIGNATION_FORM = "createDesignationForm";

export const designationInitialValues = {
  designation: "",
};

export const designationValidationSchemas = Yup.object().shape({
  designation: Yup.string().required("employeeMasters.designationRequired"),
});

export const designationColumn = () => [
  {
    title: translator("employeeMasters.designation.title"),
    dataIndex: ["attributes", "designation"],
    key: "designation",
  },
  {
    title: translator("employeeMasters.action"),
    dataIndex: "action",
    key: "action",
    render: (_: string, record: IDesignationData) => {
      const attributes = record?.attributes;
      const isEditable = attributes?.is_editable;
      const isRemovable = attributes?.is_deleteable;

      if (isEditable || isRemovable) {
        return <ActionPopoverContainer item={record} />;
      }
      return null;
    },
  },
];

export const reorderColumns: ColumnsType<IDataType> = [
  { title: translator("employeeMasters.designation.title"), dataIndex: "designation" },
  { key: "sort", align: "center", width: 80, render: () => <DragHandle /> },
];

export const programActionList = (isEditable: boolean, isRemovable: boolean) => {
  const actions = [];
  if (isEditable) {
    actions.push({
      key: EDIT,
      value: "modal.edit",
      modalTitle: "employeeMasters.designation.editModalTitle",
    });
  }
  if (isRemovable) {
    actions.push({
      key: DELETE,
      value: "modal.delete",
      modalTitle: "employeeMasters.designation.deleteModalTitle",
    });
  }
  return actions;
};

export const tableColumns = [
  {
    title: "Designation",
    dataIndex: ["designation"],
    key: "name",
    fixed: "left",
    width: 150,
    checked: true,
    visibility: "freeze",
    render: (text: string) => text || "_",
  },
];

export const generateFilenameWithDate = (name: string) => {
  const today = new Date();
  const day = String(today.getDate()).padStart(2, "0"); // Ensures 2-digit day
  const month = String(today.getMonth() + 1).padStart(2, "0"); // Months are 0-based
  const year = today.getFullYear();

  return `${name} - ${day}-${month}-${year} .xlsx`;
};

export const downloadFile = (blobResponse: Blob, filename: string) => {
  const blob = new Blob([blobResponse], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }); // Adjust type as needed
  const url = window.URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = generateFilenameWithDate(filename); // Use the provided filename
  document.body.appendChild(a);
  a.click();

  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
};
