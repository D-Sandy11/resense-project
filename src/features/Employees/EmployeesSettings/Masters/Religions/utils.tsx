import translator from "@/i18n/translator";
import { RIGHT } from "@/shared/CustomColumnSelector/constants";
import {
  IReligionColumns,
  IReligionResponse,
} from "@/features/Employees/EmployeesSettings/Masters/Religions/Religions";
import { DELETE, EDIT } from "@/features/Employees/EmployeesSettings/Masters/Religions/constants";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";
import ReligionActionPopoverContainer from "@/features/Employees/EmployeesSettings/Masters/Religions/container/ReligionActionPopoverContainer";

const onCellStyle = (minWidth: number) => ({
  onCell: () => ({
    style: {
      minWidth: minWidth,
    },
  }),
});

export const religionsActionList = (is_editable: boolean, is_deleteable: boolean, is_seeded: boolean): IAction[] => {
  const actions: IAction[] = [];

  // If seeded, return an empty action list
  if (is_seeded) {
    return actions;
  }

  // Add edit action if the item is editable
  if (is_editable) {
    actions.push({
      key: EDIT,
      value: "modal.edit",
      modalTitle: "employeeMasters.castes.editb",
    });
  }

  // Add delete action if the item is deleteable
  if (is_deleteable) {
    actions.push({
      key: DELETE,
      value: "modal.delete",
      modalTitle: "employeeMasters.religions.deleteb",
    });
  }

  return actions;
};

export const religionColumns = (): IReligionColumns[] => [
  {
    title: translator("employeeMasters.religions.index"),
    dataIndex: ["attributes", "name"],
    key: "religions",
  },

  {
    title: "",
    key: "operation",
    dataIndex: "action",
    fixed: RIGHT,
    ...onCellStyle(70),

    render: (_: string, item: IReligionResponse) => {
      const { is_editable, is_deleteable, is_seeded } = item.attributes;

      const actionList = religionsActionList(is_editable ?? false, is_deleteable ?? false, is_seeded ?? false);
      return <ReligionActionPopoverContainer item={item} actionList={actionList} />;
    },
  },
];
