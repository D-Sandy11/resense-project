import translator from "@/i18n/translator";

import MaritalStatusActionPopoverContainer from "@/features/Employees/EmployeesSettings/Masters/MaritalStatus/container/MaritalStatusActionPopoverContainer";

import { RIGHT } from "@/shared/CustomColumnSelector/constants";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";

import {
  IMaritalStatusColumns,
  IMaritalStatusResponse,
} from "@/features/Employees/EmployeesSettings/Masters/MaritalStatus/MaritalStatus";

import { DELETE, EDIT } from "@/features/Employees/EmployeesSettings/constants";

const onCellStyle = (minWidth: number) => ({
  onCell: () => ({
    style: {
      minWidth: minWidth,
    },
  }),
});

export const maritalStatusActionList = (
  is_editable: boolean,
  is_deleteable: boolean,
  is_seeded: boolean,
): IAction[] => {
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
      modalTitle: "employeeMasters.maritalStatus.editb",
    });
  }

  // Add delete action if the item is deleteable
  if (is_deleteable) {
    actions.push({
      key: DELETE,
      value: "modal.delete",
      modalTitle: "employeeMasters.maritalStatus.deleteb",
    });
  }

  return actions;
};

export const maritalStatusColumns = (): IMaritalStatusColumns[] => [
  {
    title: translator("employeeMasters.maritalStatus.index"),
    dataIndex: ["attributes", "name"],
    key: "marital_status",
    ...onCellStyle(980),
  },

  {
    title: "",
    key: "operation",
    dataIndex: "action",
    fixed: RIGHT,
    ...onCellStyle(10),

    render: (_: string, item: IMaritalStatusResponse) => {
      const { is_editable, is_deleteable, is_seeded } = item.attributes;

      if (is_seeded) {
        return <></>; // If seeded, return an empty cell
      }

      const actionList = maritalStatusActionList(is_editable ?? false, is_deleteable ?? false, is_seeded ?? false);
      return <MaritalStatusActionPopoverContainer item={item} actionList={actionList} />;
    },
  },
];
