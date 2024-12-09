import React from "react";
import dayjs from "dayjs";
import { FormInstance } from "antd";

import AcademicHolidaysActionPopover from "./containers/AcademicHolidaysActionPopOver";

import { Rule } from "antd/es/form";
import translator from "@/i18n/translator";

import { UNIVERSITY } from "@/features/Settings/constants";
import { RIGHT } from "@/shared/CustomColumnSelector/constants";
import {
  IAcademicHolidaysColumns,
  ISelctListProps,
  IEducationalUnitResponse,
  IEditResponseData,
  IColumns,
} from "./AcademicHolidays";
import { DELETE, EDIT } from "./constants";
import { FREEZE } from "@/features/Employees/EmployeesRecords/constants";

const onCellStyle = (minWidth: number) => ({
  onCell: () => ({
    style: {
      minWidth: minWidth,
    },
  }),
});

export const initialValue = {
  date: "",
  name: "",
  edu_unit_uid: "",
  year: "",
};

export const updatedInitialValues = (
  academicHolidaysData: { name: string; date: Date; edu_unit_uid: string; calender_year: string; year: Date },
  educationalUnitsList: IEducationalUnitResponse | undefined,
) => {
  const edu_unit = educationalUnitsList?.data?.educational_unit_list?.find(
    (ele: ISelctListProps) => ele.value === academicHolidaysData?.edu_unit_uid,
  );
  return {
    name: academicHolidaysData?.name,
    date: dayjs(academicHolidaysData?.date),
    edu_unit_uid: edu_unit?.label,
    year: academicHolidaysData?.calender_year,
  };
};

export const programActionList = () => [
  {
    key: EDIT,
    value: "modal.edit",
    modalTitle: "academicHolidays.modal.editHoliday",
  },
  {
    key: DELETE,
    value: "modal.delete",
    modalTitle: "academicHolidays.modal.deleteHoliday",
  },
];

export const tableColumns: IColumns[] = [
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
    title: "date",
    dataIndex: ["date"],
    key: "date",
    fixed: "left",
    width: 150,
    checked: true,
    visibility: "freeze",
    render: (text: string) => text || "_",
  },
];

export const getCalendarYearOptions = (startYearString: string) => {
  const currentYear = dayjs().year();
  const yearsArray = [];
  const startYear = parseInt(startYearString, 10); // Convert startYear to a number

  for (let year = startYear; year <= currentYear; year++) {
    yearsArray.push({ label: year.toString(), value: year.toString() });
  }
  return yearsArray?.reverse();
};

export const academicHolidaysBukColumns: () => IAcademicHolidaysColumns[] = () => [
  {
    title: translator("academicHolidays.labels.holiday"),
    dataIndex: ["attributes", "name"],
    key: "general_session",
  },
  {
    title: translator("academicHolidays.labels.date"),
    dataIndex: ["attributes", "date"],
    key: "date",
  },
  {
    title: "",
    key: "operation",
    fixed: RIGHT,
    visibility: FREEZE,
    checked: true,
    width: 60,
    ...onCellStyle(60),
    render: (_: string, record: IEditResponseData) => {
      if (record) {
        return React.createElement(AcademicHolidaysActionPopover, { item: record });
      }
      return <></>;
    },
  },
];

export const getMinMaxDateRangeBasedOnYear = (calendarYear: string) => {
  const year = parseInt(calendarYear, 10);
  const currentYear = dayjs().year();
  const minDate = dayjs(`${year}-01-01`); // 1st Jan of the given year
  const maxDate = year === currentYear ? dayjs() : dayjs(`${year}-12-31`); // Today if current year, otherwise Dec 31 of given year
  return { minDate, maxDate };
};

export const getImportButtonDisabled = (bulkCreateForm: FormInstance, type: string): boolean => {
  const fields = type === UNIVERSITY ? ["calendar_year", "edu_unit_uid"] : ["calendar_year"];
  const fieldsValues = bulkCreateForm.getFieldsValue(fields);
  const allFieldsExist = fields.every((field) => fieldsValues[field] !== undefined && fieldsValues[field] !== "");
  return !allFieldsExist;
};

export const validationSchema = (): { [key: string]: Rule[] } => ({
  educational_unit: [{ required: true, message: translator("academicHolidays.required.educationalUnit") }],
  calendar_year: [{ required: true, message: translator("academicHolidays.required.year") }],
});

export const getLabelFromUid = (list: { label: string; value: string }[], uid: string) => {
  const req_val = list?.find((ele) => ele.value === uid);
  return req_val?.label;
};
