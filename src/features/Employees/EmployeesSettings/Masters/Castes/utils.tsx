import translator from "@/i18n/translator";
import { RIGHT } from "@/shared/CustomColumnSelector/constants";
import { DELETE, EDIT } from "@/features/Employees/EmployeesSettings/Masters/Castes/constants";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";
import CastesActionPopoverContainer from "@/features/Employees/EmployeesSettings/Masters/Castes/container/CastesActionPopoverContainer";
import { ICasteColumns, ICasteResponse, IValueLabel } from "./Castes";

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

export const religionDataTransformForFilters = (religionsData: IValueLabel[]) => {
  return religionsData.map((religion) => ({
    value: religion.value,
    text: religion.label,
  }));
};

export const castesColumns = (religionData: IValueLabel[]): ICasteColumns[] => [
  {
    title: translator("employeeMasters.castes.index"),
    dataIndex: ["attributes", "name"],
    key: "castes",
    ...onCellStyle(30),
  },

  {
    title: translator("employeeMasters.castes.religion"),
    dataIndex: ["attributes", "religion_name"],
    key: "religion_name",
    filters: religionDataTransformForFilters(religionData),
    onFilter: (value, record) => {
      return record.attributes.religion_uid === value;
    },
    ...onCellStyle(30),
  },

  {
    title: "",
    key: "operation",
    fixed: RIGHT,
    ...onCellStyle(70),

    render: (_: string, item: ICasteResponse) => {
      const isDeleteable = item.attributes.is_deleteable;
      const actionList = castesActionList(isDeleteable ?? false);
      return <CastesActionPopoverContainer item={item} actionList={actionList} />;
    },
  },
];
