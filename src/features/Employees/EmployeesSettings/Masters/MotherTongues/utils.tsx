import translator from "@/i18n/translator";
import { RIGHT } from "@/shared/CustomColumnSelector/constants";
import {
  IMotherTongueColumns,
  IMotherTongueResponse,
} from "@/features/Employees/EmployeesSettings/Masters/MotherTongues/MotherTongues";
import { DELETE, EDIT } from "@/features/Employees/EmployeesSettings/Masters/MotherTongues/constants";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";
import MotherTonguesActionPopoverContainer from "@/features/Employees/EmployeesSettings/Masters/MotherTongues/container/MotherTonguesActionPopoverContainer";

const onCellStyle = (minWidth: number) => ({
  onCell: () => ({
    style: {
      minWidth: minWidth,
    },
  }),
});

export const motherTonguesActionList = (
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
      modalTitle: "employeeMasters.motherTongues.editb",
    });
  }

  // Add delete action if the item is deleteable
  if (is_deleteable) {
    actions.push({
      key: DELETE,
      value: "modal.delete",
      modalTitle: "employeeMasters.motherTongues.deleteb",
    });
  }

  return actions;
};

export const motherTongueColumns = (): IMotherTongueColumns[] => [
  {
    title: translator("employeeMasters.motherTongues.index"),
    dataIndex: ["attributes", "name"],
    key: "mother_tongues",
    ...onCellStyle(980),
  },

  {
    title: "",
    key: "operation",
    dataIndex: "action",
    fixed: RIGHT,
    ...onCellStyle(20),

    render: (_: string, item: IMotherTongueResponse) => {
      const { is_editable, is_deleteable, is_seeded } = item.attributes;

      if (is_seeded) {
        return <></>; // If seeded, return an empty cell
      }

      const actionList = motherTonguesActionList(is_editable ?? false, is_deleteable ?? false, is_seeded ?? false);
      return <MotherTonguesActionPopoverContainer item={item} actionList={actionList} />;
    },
  },
];
