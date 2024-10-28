import CastesActionPopoverContainer from "@/features/Employees/EmployeesSettings/Masters/Castes/container/CastesActionPopoverContainer";

import translator from "@/i18n/translator";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";
import { RIGHT } from "@/shared/CustomColumnSelector/constants";

import { DELETE, EDIT } from "@/features/Employees/EmployeesSettings/Masters/Castes/constants";

import {
  ICasteColumns,
  ICasteResponse,
  IValueLabel,
} from "@/features/Employees/EmployeesSettings/Masters/Castes/Castes";

const onCellStyle = (minWidth: number) => ({
  onCell: () => ({
    style: {
      minWidth: minWidth,
    },
  }),
});

export const castesActionList = (is_editable: boolean, is_deleteable: boolean, is_seeded: boolean): IAction[] => {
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
    // ...onCellStyle(490),
  },

  {
    title: translator("employeeMasters.castes.religion"),
    dataIndex: ["attributes", "religion_name"],
    key: "religion_name",
    filters: religionDataTransformForFilters(religionData),
    onFilter: (value, record) => {
      console.log("value", value);
      console.log("record", record);
      return record.attributes.religion_uid === value;
    },
  },

  {
    title: "",
    key: "operation",
    fixed: RIGHT,
    ...onCellStyle(20),

    render: (_: string, item: ICasteResponse) => {
      const { is_editable, is_deleteable, is_seeded } = item.attributes;

      // Check if is_seeded is true, and return nothing if it is
      if (is_seeded) {
        return <></>;
      }

      const actionList = castesActionList(is_editable ?? false, is_deleteable ?? false, is_seeded ?? false);
      return <CastesActionPopoverContainer item={item} actionList={actionList} />;
    },
  },
];

export const casteTableColumns = [
  {
    title: "Name",
    dataIndex: ["name"],
    key: "name",
    fixed: "left",
    width: 150,
    checked: true,
    visibility: "freeze",
    render: (text: string) => text || "_",
  },

  {
    title: "Religion",
    dataIndex: ["religion"],
    key: "religion",
    fixed: "left",
    width: 150,
    checked: true,
    visibility: "freeze",
    render: (text: string) => text || "_",
  },
];
