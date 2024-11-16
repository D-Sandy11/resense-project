import GenderActionPopOver from "@/features/Employees/EmployeesSettings/Masters/Genders/containers/ActionPopOverContainer";
import translator from "@/i18n/translator";

import { DELETE, EDIT } from "@/features/Employees/EmployeesSettings/constants";
import { IGenderData } from "@/features/Employees/EmployeesSettings/Masters/employee_masters";

export const genderColumns = () => [
  {
    title: translator("employeeMasters.gender.title"),
    dataIndex: ["attributes", "gender"],
    key: "gender",
  },
  {
    title: translator("employeeMasters.action"),
    dataIndex: "action",
    key: "action",
    render: (_: string, record: IGenderData) => {
      const attributes = record?.attributes;
      const isRemovable = attributes?.is_deleteable;
      const isEditable = attributes?.is_editable;

      if (isRemovable || isEditable) {
        return <GenderActionPopOver item={record} />;
      }
    },
  },
];

export const genderActionList = (isEditable: boolean, isRemovable: boolean) => {
  const actions = [];

  if (isEditable) {
    actions.push({
      key: EDIT,
      value: "modal.edit",
      modalTitle: "employeeMasters.gender.editModalTitle",
    });
  }

  if (isRemovable) {
    actions.push({
      key: DELETE,
      value: "modal.delete",
      modalTitle: "employeeMasters.gender.deleteModalTitle",
    });
  }
  return actions;
};

export const tableColumns = [
  {
    title: "Gender",
    dataIndex: ["gender"],
    key: "name",
    fixed: "left",
    width: 150,
    checked: true,
    visibility: "freeze",
    render: (text: string) => text || "_",
  },
];
