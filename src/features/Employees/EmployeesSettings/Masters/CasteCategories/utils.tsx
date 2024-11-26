import translator from "@/i18n/translator";
import {
  ICasteCategoryColumns,
  ICasteCategoryResponse,
} from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/CasteCategories";
import { DELETE, EDIT } from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/constants";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";
import CasteCategoryActionPopoverContainer from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/container/CasteCategoryActionPopoverContainer";

export const casteCategoriesActionList = (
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
      modalTitle: "employeeMasters.casteCategories.editb",
    });
  }

  if (is_deleteable) {
    actions.push({
      key: DELETE,
      value: "modal.delete",
      modalTitle: "employeeMasters.casteCategories.deleteb",
    });
  }

  return actions;
};

export const casteCategoriesColumns = (): ICasteCategoryColumns[] => [
  {
    title: translator("employeeMasters.casteCategories.index"),
    dataIndex: ["attributes", "name"],
    key: "caste_categories",
  },

  {
    title: translator("employeeMasters.action"),
    key: "operation",

    render: (item: ICasteCategoryResponse) => {
      const { is_editable, is_deleteable, is_seeded } = item.attributes;

      if (is_seeded) {
        return <></>;
      }

      const actionList = casteCategoriesActionList(is_editable ?? false, is_deleteable ?? false, is_seeded ?? false);
      return <CasteCategoryActionPopoverContainer item={item} actionList={actionList} />;
    },
  },
];

export const tableColumns = [
  {
    title: "Caste Categories",
    dataIndex: ["name"],
    key: "name",
    fixed: "left",
    width: 150,
    checked: true,
    visibility: "freeze",
    render: (text: string) => text || "_",
  },
];
