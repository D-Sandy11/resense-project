import * as Yup from "yup";
// import { AlignType } from "rc-table/lib/interface";

import GenderActionPopOver from "@/features/EmployeesSettings/Masters/Genders/containers/ActionPopOverContainer";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";
import translator from "@/i18n/translator";

import { DELETE, EDIT } from "@/features/EmployeesSettings/constants";
import { IGenderData } from "@/features/EmployeesSettings/Masters/employee_masters";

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
    render: (_: string, record: IGenderData) => <GenderActionPopOver item={record} />,
    // TODO : Action Columun to be right aligned
    // align: "right" as AlignType,
  },
];

export const programActionList = (isDeletable: boolean = false): IAction[] => {
  const actionList: IAction[] = [
    {
      key: EDIT,
      value: "modal.edit",
      modalTitle: "employeeMasters.gender.editModalTitle",
    },
    {
      key: DELETE,
      value: "modal.delete",
      modalTitle: "employeeMasters.gender.editModalTitle",
    },
  ];

  if (isDeletable) {
    return actionList;
  } else {
    return actionList.filter((ele) => ele.key !== DELETE);
  }
};
