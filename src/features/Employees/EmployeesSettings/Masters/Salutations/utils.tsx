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
    modalTitle: "programManagement.bos-minors.editb",
  });

  if (is_deleteable) {
    actions.push({
      key: DELETE,
      value: "modal.delete",
      modalTitle: "programManagement.bos-minors.deleteb",
    });
  }

  return actions;
};

export const salutationsColumns = (): ISalutationColumns[] => [
  {
    title: translator("employeeMasters.salutations.index"),
    dataIndex: ["attributes", "salutation"],
    key: "salutations",
  },

  {
    title: "",
    key: "operation",
    fixed: RIGHT,
    ...onCellStyle(70),

    render: (item: ISalutationResponse) => {
      const isDeleteable = item.attributes.is_deleteable;
      const actionList = salutationsActionList(isDeleteable ?? false);
      return <SalutationActionPopoverContainer item={item} actionList={actionList} />;
    },
  },
];
