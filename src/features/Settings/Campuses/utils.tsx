import dayjs from "dayjs";

import CampusesActionPopOverContainer from "@/features/Settings/Campuses/containers/CampusesActionPopOverContainer";

import translator from "@/i18n/translator";

import { DELETE, EDIT } from "@/features/Settings/constants";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";
import { ICampusDataFormat } from "@/features/Settings/Campuses/campuses";

export const columns = () => {
  return [
    {
      title: translator("settings.campuses.table.name"),
      dataIndex: ["attributes", "name"],
      key: "name",
    },
    {
      title: translator("settings.campuses.table.code"),
      dataIndex: ["attributes", "code"],
      key: "code",
    },
    {
      title: translator("settings.campuses.table.establishmentYear"),
      dataIndex: ["attributes", "establishment_year"],
      key: "establishment_year",
    },
    {
      title: translator("timetable.coulmnTitle.action"),
      key: "action",
      render: (item: ICampusDataFormat) => <CampusesActionPopOverContainer item={item} />,
    },
  ];
};

export const getCalendarYearOptions = (startYear: string | undefined, upto?: string | null) => {
  if (startYear) {
    const currentYear = dayjs().year();
    const options = [];
    for (let i = parseInt(startYear); i < currentYear + 1; i++) {
      const nextYearSuffix = `${i + 1}`.slice(-2); // Extract last 2 digits of the next year
      const yearRange = `${i}-${nextYearSuffix}`;
      options.push({
        label: yearRange,
        value: yearRange, // Optional: Use the same value as the label
      });
      if (yearRange === upto) {
        break;
      }
    }
    return options?.reverse();
  }
  return [];
};

export const campusesActionList = (isDeletable: boolean = false): IAction[] => {
  const actionList: IAction[] = [
    {
      key: EDIT,
      value: "modal.edit",
      modalTitle: "settings.campuses.modal.edit",
    },
    {
      key: DELETE,
      value: "modal.delete",
      modalTitle: "settings.campuses.modal.delete",
    },
  ];

  if (isDeletable) {
    return actionList;
  } else {
    return actionList.filter((ele) => ele.key !== DELETE);
  }
};
