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

export const casteCategoriesActionList = (is_deleteable: boolean): IAction[] => {
  const actions = [];

  actions.push({
    key: EDIT,
    value: "modal.edit",
    modalTitle: "employeeMasters.casteCategories.editb",
  });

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
    title: "",
    key: "operation",
    fixed: RIGHT,
    ...onCellStyle(70),

    render: (item: ICasteCategoryResponse) => {
      const isDeleteable = item.attributes.is_deleteable;
      const actionList = casteCategoriesActionList(isDeleteable ?? false);
      return <CasteCategoryActionPopoverContainer item={item} actionList={actionList} />;
    },
  },
];
