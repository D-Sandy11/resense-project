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

export const motherTonguesActionList = (is_deleteable: boolean): IAction[] => {
  const actions = [];

  actions.push({
    key: EDIT,
    value: "modal.edit",
    modalTitle: "employeeMasters.motherTongues.editb",
  });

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
  },

  {
    title: "",
    key: "operation",
    dataIndex: "action",
    fixed: RIGHT,
    ...onCellStyle(70),

    render: (_: string, item: IMotherTongueResponse) => {
      const isDeleteable = item.attributes.is_deleteable;
      const actionList = motherTonguesActionList(isDeleteable ?? false);
      return <MotherTonguesActionPopoverContainer item={item} actionList={actionList} />;
    },
  },
];
