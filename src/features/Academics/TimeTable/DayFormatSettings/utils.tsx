import { ILabelValueProps, Ilist } from "./DayformatSettings.d";
import { DELETE, EDIT } from "../AcademicHolidays/constants";

export const updateTabsDetails = ({ data }: { data: Ilist[] }) => {
  const activeSideBarDetails: ILabelValueProps[] = [];
  data?.map((ele: Ilist) => {
    activeSideBarDetails.push({
      label: ele?.attributes?.name,
      value: ele?.attributes?.uid,
    });
  });
  return activeSideBarDetails;
};

export const getCurrentTabBasedOnUid = (data: Ilist[], uid: string) => {
  const tabDetails = data.find((ele) => ele.attributes.uid === uid);
  return tabDetails!.attributes;
};

export const getFooterData = (data: string[]) => {
  const footer = "Weekly Off: ";
  if (data?.length) {
    return footer + data?.join(", ");
  }
  return "";
};

export const actionListArray = [
  {
    key: EDIT,
    value: "modal.edit",
    modalTitle: "dayFormats.modal.editModalTitle",
  },
  {
    key: DELETE,
    value: "modal.delete",
    modalTitle: "dayFormats.modal.deleteModalTitle",
  },
];

export const tableColumns = [
  {
    title: "Session/Recess",
    key: "name",
    dataIndex: "name",
  },
  {
    title: "Start Time",
    key: "start_time",
    dataIndex: "start_time",
  },
  {
    title: "End Time",
    key: "end_time",
    dataIndex: "end_time",
  },
];
