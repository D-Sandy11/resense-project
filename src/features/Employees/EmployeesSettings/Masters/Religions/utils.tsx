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

export const religionsActionList = (is_deleteable: boolean): IAction[] => {
  const actions = [];

  actions.push({
    key: EDIT,
    value: "modal.edit",
    modalTitle: "employeeMasters.religions.editb",
  });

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
      const isDeleteable = item.attributes.is_deleteable;
      const actionList = religionsActionList(isDeleteable ?? false);
      return <ReligionActionPopoverContainer item={item} actionList={actionList} />;
    },
  },
];
