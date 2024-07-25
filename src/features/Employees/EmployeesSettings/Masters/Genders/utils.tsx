import * as Yup from "yup";

import GenderActionPopOver from "@/features/Employees/EmployeesSettings/Masters/Genders/containers/ActionPopOverContainer";
import translator from "@/i18n/translator";

import { DELETE, EDIT } from "@/features/Employees/EmployeesSettings/constants";
import { IGenderData } from "@/features/Employees/EmployeesSettings/Masters/employee_masters";

export const genderInitialValues = {
  gender: "",
};

export const genderValidationSchemas = Yup.object().shape({
  gender: Yup.string().required("employeeMasters.genderRequired"),
});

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
      const isEditable = attributes?.is_editable;
      const isRemovable = attributes?.is_removable;

      if (isEditable || isRemovable) {
        return <GenderActionPopOver item={record} />;
      }
      return null;
    },
  },
];

export const programActionList = (isEditable: boolean, isRemovable: boolean) => {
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
