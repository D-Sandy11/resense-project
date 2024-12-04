import * as Yup from "yup";

import EducationalUnitActionPopOverContainer from "@/features/Settings/EducationalUnit/containers/EducationalUnitActionPopOverContainer";

import translator from "@/i18n/translator";

import { IAction } from "@/shared/CustomActionPopover/customActionPopover";
import { DELETE, EDIT } from "@/features/Settings/constants";
import { IColumn, IEducationalUnitResponse } from "@/features/Settings/EducationalUnit/educational";
import { educationalUnitCodeRegex } from "@/utils/constants/validateConstant";

export const validationSchema = Yup.object({
  name: Yup.string().required("settings.educationalUnit.modal.nameRequired"),
  code: Yup.string()
    .matches(educationalUnitCodeRegex, "settings.educationalUnit.modal.codeInvalid")
    .required("settings.educationalUnit.modal.codeRequired"),
});

export const columns: () => IColumn[] = () => [
  {
    title: translator("settings.educationalUnit.table.columnNameTitle"),
    dataIndex: ["attributes", "name"],
    key: "name",
  },
  {
    title: translator("settings.educationalUnit.table.columnCodeTitle"),
    dataIndex: ["attributes", "code"],
    key: "code",
  },
  {
    title: translator("settings.educationalUnit.table.establishmentYearTitle"),
    dataIndex: ["attributes", "establishment_year"],
    key: "establishment_year",
  },
  {
    title: translator("settings.educationalUnit.table.columnActionTitle"),
    key: "action",
    render: (item: IEducationalUnitResponse) => <EducationalUnitActionPopOverContainer item={item} />,
  },
];

//Educational action list
export const educationalActionList = (isDeletable: boolean = false): IAction[] => {
  const actionList: IAction[] = [
    {
      key: EDIT,
      value: "modal.edit",
      modalTitle: "settings.educationalUnit.modalTitle.edit",
    },
    {
      key: DELETE,
      value: "modal.delete",
      modalTitle: "settings.educationalUnit.modalTitle.delete",
    },
  ];

  if (isDeletable) {
    return actionList;
  } else {
    return actionList.filter((ele) => ele.key !== DELETE);
  }
};

export const getCampusList = (data: IEducationalUnitResponse[]) => {
  const options: { label: string; value: string }[] = [];
  data.map((ele) => {
    const label = ele.attributes.code + " - " + ele.attributes.name;
    options.push({ label, value: ele.attributes.uid });
  });
  return options;
};
