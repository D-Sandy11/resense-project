import * as Yup from "yup";

import ActionPopoverContainer from "@/features/EmployeesSettings/Masters/Designation/containers/ActionPopOverContainer";

import { ColumnsType } from "antd/es/table";
import { DragHandle } from "@/shared/CustomDraggableRowsTable";
import translator from "@/i18n/translator";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";

import { DELETE, EDIT } from "@/features/EmployeesSettings/constants";
import { IDataType, IDesignationData } from "@/features/EmployeesSettings/Masters/employee_masters";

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
    render: (_: string, record: IDesignationData) => <ActionPopoverContainer item={record} />,
  },
];

export const reorderColumns: ColumnsType<IDataType> = [
  { title: translator("employeeMasters.designation.title"), dataIndex: "designation" },
  { key: "sort", align: "center", width: 80, render: () => <DragHandle /> },
];

export const programActionList = (isDeletable: boolean = false): IAction[] => {
  const actionList: IAction[] = [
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

  if (isDeletable) {
    return actionList;
  } else {
    return actionList.filter((ele) => ele.key !== DELETE);
  }
};
