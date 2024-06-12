import * as Yup from "yup";

import ActionPopover from "@/features/Settings/AcademicMasters/ProgramAdditionalRequirement/containers/ActionPopover";

import translator from "@/i18n/translator";
import {
  IProgramData,
  IProgramRequirement,
} from "@/features/Settings/AcademicMasters/ProgramAdditionalRequirement/requirement";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";
import { DELETE, EDIT } from "../../constants";
import { programAdditonalRequirementRegex } from "@/utils/constants/validateConstant";

//Program action list
export const programActionList = (isDeletable: boolean = false): IAction[] => {
  const actionList: IAction[] = [
    {
      key: EDIT,
      value: "modal.edit",
      modalTitle: "settings.academicMasters.additionalPrograms.editTitle",
    },
    {
      key: DELETE,
      value: "modal.delete",
      modalTitle: "settings.academicMasters.additionalPrograms.editTitle",
    },
  ];

  if (isDeletable) {
    return actionList;
  } else {
    return actionList.filter((ele) => ele.key !== DELETE);
  }
};

export const columns = () => [
  {
    title: translator("settings.academicMasters.additionalPrograms.additionalProgramTitle"),
    dataIndex: ["attributes", "name"],
    key: "program",
  },
  {
    title: translator("settings.academicMasters.additionalPrograms.actionColumn"),
    key: "action",
    render: (item: IProgramRequirement) => <ActionPopover item={item} />,
  },
];

export const initialValues: IProgramData = {
  program: "",
};

export const validationSchema = Yup.object({
  program: Yup.string()
    .matches(
      programAdditonalRequirementRegex,
      "settings.academicMasters.additionalPrograms.additionalProgramErrorAlphanumeric",
    )
    .min(2, "settings.academicMasters.additionalPrograms.additionalProgramErrorMin")
    .max(60, "settings.academicMasters.additionalPrograms.additionalProgramErrorMax")
    .required("settings.academicMasters.additionalPrograms.additionalProgramRequired"),
});
