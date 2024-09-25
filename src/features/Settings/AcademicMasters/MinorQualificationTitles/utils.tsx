import translator from "@/i18n/translator";
import { RIGHT } from "@/shared/CustomColumnSelector/constants";
import {
  IMinorQualificationAttributes,
  IMinorQualificationTitlesColumns,
} from "@/features/Settings/AcademicMasters/MinorQualificationTitles/MinorQualificationTitles";
import MinorQualificationActionPopoverContainer from "@/features/Settings/AcademicMasters/MinorQualificationTitles/container/MinorQualificationActionPopoverContainer";
import { IAction } from "@/shared/NewCustomActionPopover/newCustomActionPopover";
import { DELETE, EDIT } from "@/features/Settings/BoardOfStudies/BoardOfStudy/constant";

const onCellStyle = (minWidth: number) => ({
  onCell: () => ({
    style: {
      minWidth: minWidth,
    },
  }),
});

export const minorsQualificationTitlesActionList = (is_deleteable: boolean): IAction[] => {
  const actions = [];

  actions.push({
    key: EDIT,
    value: "modal.edit",
    modalTitle: "settings.academicMasters.minorQualTitle.editB",
  });

  if (is_deleteable) {
    actions.push({
      key: DELETE,
      value: "modal.delete",
      modalTitle: "settings.academicMasters.minorQualTitle.delete",
    });
  }

  return actions;
};

export const minorQualificationColumns: () => IMinorQualificationTitlesColumns[] = () => [
  {
    title: translator("settings.academicMasters.minorQualTitle.tableHeader"),
    dataIndex: ["attributes", "title"],
    key: "minor_qual_titles",
    ...onCellStyle(980),
  },
  {
    title: "",
    dataIndex: "action",
    key: "action",
    fixed: RIGHT,
    ...onCellStyle(60),
    render: (_: string, record: IMinorQualificationAttributes) => (
      <MinorQualificationActionPopoverContainer item={record} />
    ),
  },
];
