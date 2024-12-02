import dayjs from "dayjs";

export const CREATE_FORM = "createDayFormatsForm";
export const UPDATE_FORM = "updateDayFormatsForm";
export const DELETE_FORM = "deleteDayFormatsForm";
export const EDUCATIONAL_UNIT = "edu_unit_uid";
export const NAME = "name";
export const WEEKLYOFF = "weekly_off";

export const weeklyOffOptions = [
  {
    label: "Monday",
    value: "monday",
  },
  {
    label: "Tuesday",
    value: "tuesday",
  },
  {
    label: "Wednesday",
    value: "wednesday",
  },
  {
    label: "Thursday",
    value: "thursday",
  },
  {
    label: "Friday",
    value: "friday",
  },
  {
    label: "Saturday",
    value: "saturday",
  },
  {
    label: "Sunday",
    value: "sunday",
  },
];

export const TimePickerFormat = "HH:mm";

export const TableInitialValue = [
  {
    key: 1,
    name: "Session 1",
    start_time: dayjs("08:00", TimePickerFormat),
    end_time: dayjs("09:00", TimePickerFormat),
  },
];
