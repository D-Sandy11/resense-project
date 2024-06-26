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
    render: (_: string, record: IGenderData) =>
      record.attributes.is_editable && record.attributes.is_removable ? <GenderActionPopOver item={record} /> : "",
    // TODO : Action Columun to be right aligned
    // align: "right" as AlignType,
  },
];
export const programActionList = () => [
  {
    key: EDIT,
    value: "modal.edit",
    modalTitle: "employeeMasters.gender.editModalTitle",
  },
  {
    key: DELETE,
    value: "modal.delete",
    modalTitle: "employeeMasters.gender.deleteModalTitle",
  },
];
