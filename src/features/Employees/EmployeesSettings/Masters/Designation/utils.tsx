import * as Yup from "yup";

import ActionPopoverContainer from "@/features/Employees/EmployeesSettings/Masters/Designation/containers/ActionPopOverContainer";

import { ColumnsType } from "antd/es/table";
import { DragHandle } from "@/shared/CustomDraggableRowsTable";
import translator from "@/i18n/translator";

import { DELETE, EDIT } from "@/features/Employees/EmployeesSettings/constants";
import { IDataType, IDesignationData } from "@/features/Employees/EmployeesSettings/Masters/employee_masters";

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
    render: (_: string, record: IDesignationData) =>
      record.attributes.is_editable && record.attributes.is_deletable ? <ActionPopoverContainer item={record} /> : "",
  },
];

export const reorderColumns: ColumnsType<IDataType> = [
  { title: translator("employeeMasters.designation.title"), dataIndex: "designation" },
  { key: "sort", align: "center", width: 80, render: () => <DragHandle /> },
];

export const programActionList = () => [
  {
    key: EDIT,
    value: "modal.edit",
    modalTitle: "employeeMasters.designation.editModalTitle",
  },
  {
    key: DELETE,
    value: "modal.delete",
    modalTitle: "employeeMasters.designation.deleteModalTitle",
  },
];
