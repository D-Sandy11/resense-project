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
      const isRemovable = attributes?.is_deletable;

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
