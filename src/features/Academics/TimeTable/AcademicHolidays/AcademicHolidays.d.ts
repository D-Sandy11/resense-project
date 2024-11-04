import { FormInstance } from "antd";
import dayjs, { Dayjs } from "dayjs";
import { DefaultOptionType } from "antd/es/select";

import { IDateRange, IResponseData } from "../AcademicHolidays";

interface AcademicHolidaysProps {
  form: FormInstance;
  handleOnSearch: (value: string) => void;
  data: IResponseData[];
  isLoading: boolean;
  handleOnDownloadReport: () => void;
  toggleModal: () => void;
  toggleBulkCreateModal: () => void;
  totalRecords: number;
  pageSize: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  setPageSize: React.Dispatch<React.SetStateAction<number>>;
  handleTableChange: (pagination: { current: number; pageSize: number }) => void;
  isModalOpen: boolean;
  handleOnCancel: () => void;
  handleFormSubmit: (values: ICreateModalValues) => Promise<void>;
  educationalUnitData: ISelctListProps[] | undefined; // Type based on assumption about educationalUnitData structure
  selectEducationalUnit: string;
  handleEducationalUnit: (value: string) => void;
  selectedEducationalUnit: string;
  establishmentYearsOptions: ISelctListProps[];
  selectedCalendarYear: string;
  handleEstablishmentYearChange: (value: string) => void;
  setCalendarYear: React.Dispatch<React.SetStateAction<string>>;
  dateRange: IDateRange;
}

export interface ISelctListProps extends DefaultOptionType {
  value: string;
  label: string;
}

export interface IEducationalUnitResponse {
  success: boolean;
  data: {
    educational_unit_list: ISelctListProps[];
  };
  message: string;
}

export interface ICreateModalValues {
  name: string;
  date: Dayjs | string | dayjs.Dayjs;
  edu_unit_uid?: string;
  year?: string;
  calender_year?: string;
}

export interface IAcademicHolidaysColumns {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  width?: number;
  render?: (_: string, record: IEditResponseData) => JSX.Element;
}

export interface IAttributes {
  name: string;
  uid: string;
  org_uid?: string;
  edu_unit_uid: string;
  date: Date;
  calender_year?: string;
}

export interface IResponseData {
  id: string;
  type: string;
  attributes: IAttributes[] | IAttributes;
}

export interface IEditResponseData {
  id: string;
  type: string;
  attributes: IAttributes;
}

export interface IAcademicHolidaysResponseData {
  success: boolean;
  data: IResponseData;
  message: string;
}

export interface IAcademicHolidaysActionResponseData {
  success: boolean;
  data: IEditResponseData;
  message: string;
}

export interface IAcademicHolidaysActionPopOverContainerProps {
  item: IEditResponseData;
}
// {
//   "academic_holidays": {
//       "edu_unit_uid": "f11e856f-4a7c-404c-8d32-7ec1c182f302",
//       "name": "DSA",
//       "calender_year": 2001,
//       "date": "Tue, 01 Oct 2024"
//   }
// }

interface IUpdateAcademicHolidays {
  name: string;
  date: Dayjs | string;
}
export interface IUpdateHolidayPayload {
  academic_holidays: IUpdateAcademicHolidays;
}
export interface ICreateHolidayPayload {
  academic_holidays: ICreateModalValues;
}

export interface IAcademicHolidaysCreateModalBody {
  form: FormInstance;
  formName: string;
  handleFormSubmit: (values) => void;
  educationalUnitData: ISelctListProps[] | undefined;
  establishmentYearsOptions: ISelctListProps[] | undefined;
  setCalendarYear: (e: string) => void;
  dateRange: {
    minDate: Dayjs;
    maxDate: Dayjs;
  };
}

export interface IDateRange {
  minDate: dayjs.Dayjs | string | Date | undefined;
  maxDate: dayjs.Dayjs | string | Date | undefined;
}

export interface IAcademicHolidaysActionsModal {
  form: FormInstance;
  formName: string;
  handleFormSubmit: (values) => void;
  initialValues: ICreateModalValues;
  isDeleteAction: boolean;
  // educationalUnitData: ISelctListProps;
  // establishmentYearsOptions: ISelctListProps;
  // setCalendarYear: (e: string) => void;
  dateRange: IDateRange;
}
