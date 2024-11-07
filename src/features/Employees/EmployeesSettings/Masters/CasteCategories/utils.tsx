import translator from "@/i18n/translator";
import { RIGHT } from "@/shared/CustomColumnSelector/constants";
import {
  ICasteCategoryColumns,
  ICasteCategoryResponse,
} from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/CasteCategories";
import { DELETE, EDIT } from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/constants";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";
import CasteCategoryActionPopoverContainer from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/container/CasteCategoryActionPopoverContainer";

const onCellStyle = (minWidth: number) => ({
  onCell: () => ({
    style: {
      minWidth: minWidth,
    },
  }),
});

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
    ...onCellStyle(980),
  },

  {
    title: "",
    key: "operation",
    fixed: RIGHT,
    ...onCellStyle(10),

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
