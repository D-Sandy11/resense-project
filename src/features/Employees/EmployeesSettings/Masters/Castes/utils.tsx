import translator from "@/i18n/translator";
import { RIGHT } from "@/shared/CustomColumnSelector/constants";
import { IReligionColumns } from "@/features/Employees/EmployeesSettings/Masters/Religions/Religions";
import { DELETE, EDIT } from "@/features/Employees/EmployeesSettings/Masters/Religions/constants";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";
import ReligionActionPopoverContainer from "@/features/Employees/EmployeesSettings/Masters/Religions/container/ReligionActionPopoverContainer";
import { ICastesResponse } from "./Castes";

const onCellStyle = (minWidth: number) => ({
  onCell: () => ({
    style: {
      minWidth: minWidth,
    },
  }),
});

export const castesActionList = (is_deleteable: boolean): IAction[] => {
  const actions = [];

  actions.push({
    key: EDIT,
    value: "modal.edit",
    modalTitle: "employeeMasters.castes.editb",
  });

  if (is_deleteable) {
    actions.push({
      key: DELETE,
      value: "modal.delete",
      modalTitle: "employeeMasters.castes.deleteb",
    });
  }

  return actions;
};

export const castesColumns = (): IReligionColumns[] => [
  {
    title: translator("employeeMasters.castes.index"),
    dataIndex: ["attributes", "name"],
    key: "castes",
  },

  {
    title: "",
    key: "operation",
    fixed: RIGHT,
    ...onCellStyle(70),

    render: (_: string, item: ICastesResponse) => {
      const isDeleteable = item.attributes.is_deleteable;
      const actionList = castesActionList(isDeleteable ?? false);
      return <ReligionActionPopoverContainer item={item} actionList={actionList} />;
    },
  },
];
