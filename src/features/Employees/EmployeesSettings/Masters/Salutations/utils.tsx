import translator from "@/i18n/translator";
import { RIGHT } from "@/shared/CustomColumnSelector/constants";
import SalutationActionPopoverContainer from "@/features/Employees/EmployeesSettings/Masters/Salutations/container/SalutationActionPopoverContainer";
import {
  ISalutationColumns,
  ISalutationResponse,
} from "@/features/Employees/EmployeesSettings/Masters/Salutations/Salutations";
import { DELETE, EDIT } from "../../constants";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";

const onCellStyle = (minWidth: number) => ({
  onCell: () => ({
    style: {
      minWidth: minWidth,
    },
  }),
});

export const salutationsActionList = (is_deleteable: boolean): IAction[] => {
  const actions = [];

  actions.push({
    key: EDIT,
    value: "modal.edit",
    modalTitle: "employeeMasters.salutations.editb",
  });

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
    ...onCellStyle(10),
  },

  {
    title: "",
    key: "operation",
    dataIndex: "action",
    fixed: RIGHT,
    ...onCellStyle(10),

    render: (_: string, item: ISalutationResponse) => {
      const isDeleteable = item.attributes.is_deleteable;
      const actionList = salutationsActionList(isDeleteable ?? false);
      return <SalutationActionPopoverContainer item={item} actionList={actionList} />;
    },
  },
];
