import translator from "@/i18n/translator";
import { RIGHT } from "@/shared/CustomColumnSelector/constants";
import SalutationActionPopoverContainer from "@/features/Employees/EmployeesSettings/Masters/Salutations/container/SalutationActionPopoverContainer";
import {
  ISalutationColumns,
  ISalutationResponse,
} from "@/features/Employees/EmployeesSettings/Masters/Salutations/Salutations";
import { DELETE, EDIT } from "@/features/Employees/EmployeesSettings/Masters/Salutations/constants";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";

const onCellStyle = (minWidth: number) => ({
  onCell: () => ({
    style: {
      minWidth: minWidth,
    },
  }),
});

export const salutationsActionList = (is_editable: boolean, is_deleteable: boolean, is_seeded: boolean): IAction[] => {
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
      modalTitle: "employeeMasters.salutations.editb",
    });
  }
  if (is_deleteable) {
    actions.push({
      key: DELETE,
      value: "modal.delete",
      modalTitle: "employeeMasters.salutations.deleteb",
    });
  }

  return actions;
};

export const salutationsColumns = (): ISalutationColumns[] => [
  {
    title: translator("employeeMasters.salutations.index"),
    dataIndex: ["attributes", "name"],
    key: "salutations",
    ...onCellStyle(980),
  },

  {
    title: "",
    key: "operation",
    dataIndex: "action",
    fixed: RIGHT,
    ...onCellStyle(10),

    render: (_: string, item: ISalutationResponse) => {
      const { is_editable, is_deleteable, is_seeded } = item.attributes;

      if (is_seeded) {
        return <></>;
      }

      const actionList = salutationsActionList(is_editable ?? false, is_deleteable ?? false, is_seeded ?? false);
      return <SalutationActionPopoverContainer item={item} actionList={actionList} />;
    },
  },
];

export const tableColumns = [
  {
    title: translator("employeeMasters.salutations.name"),
    dataIndex: ["name"],
    key: "name",
    fixed: "left",
    width: 150,
    checked: true,
    visibility: "freeze",
    render: (text: string) => text || "_",
  },
];
