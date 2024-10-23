import translator from "@/i18n/translator";
import { RIGHT } from "@/shared/CustomColumnSelector/constants";
import MaritalStatusActionPopoverContainer from "@/features/Employees/EmployeesSettings/Masters/MaritalStatus/container/MaritalStatusActionPopoverContainer";
import {
  IMaritalStatusColumns,
  IMaritalStatusResponse,
} from "@/features/Employees/EmployeesSettings/Masters/MaritalStatus/MaritalStatus";
import { DELETE, EDIT } from "@/features/Employees/EmployeesSettings/constants";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";

const onCellStyle = (minWidth: number) => ({
  onCell: () => ({
    style: {
      minWidth: minWidth,
    },
  }),
});

export const maritalStatusActionList = (is_deleteable: boolean): IAction[] => {
  const actions = [];

  actions.push({
    key: EDIT,
    value: "modal.edit",
    modalTitle: "employeeMasters.maritalStatus.editb",
  });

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
  },

  {
    title: "",
    key: "operation",
    dataIndex: "action",
    fixed: RIGHT,
    ...onCellStyle(70),

    render: (_: string, item: IMaritalStatusResponse) => {
      const isDeleteable = item.attributes.is_deleteable;
      const actionList = maritalStatusActionList(isDeleteable ?? false);
      return <MaritalStatusActionPopoverContainer item={item} actionList={actionList} />;
    },
  },
];
