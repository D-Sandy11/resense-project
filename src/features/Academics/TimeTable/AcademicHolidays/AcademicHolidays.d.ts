import { FormInstance } from "antd";
import dayjs, { Dayjs } from "dayjs";
import { DefaultOptionType } from "antd/es/select";
import { UploadChangeParam, UploadFile } from "@/core/AntdWrappers";

import { IDateRange, IResponseData } from "../AcademicHolidays";

interface AcademicHolidaysProps {
  form: FormInstance;
  bulkCreateForm: FormInstance;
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
  isBulkCreateModalOpen: boolean;
  handleOnImportSubmit: () => void;
  bulkEmployeeResponse: IBulkUploadResponse | null;
  handleBulkCreateCancel: () => void;
  isBulkCreateStep1: boolean;
  orgType: string;
  handleBulkCreateSelectedStep: () => void;
  handleOnDownload: () => void;
  handleEducationalUnitChange: (value: string | null) => void;
  handleBulkYearChange: (value: string | null) => void;
  handleFileUpload: (info: UploadChangeParam<UploadFile<File>>) => void;
  tableColumns: () => IAcademicHolidaysColumns[];
  bulkTableColumns: IColumn[];
  isImportBtnDisabled: boolean;
  isEstablishmentYearNull: boolean;
}

export interface ISelctListProps extends DefaultOptionType {
  value: string;
  label: string;
}

export interface IColumns {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  sorter?: boolean;
  width?: number;
  checked?: boolean;
  filters?: { text: string; value: string }[];
  render?: unknown;
  visibility?: "default" | "freeze" | "selectable";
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
  orgType: string;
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
  isUniversity: string;
}

export interface IBulkUploadResponse {
  success: boolean;
  data?: IDataEntity | null;
  can_import: boolean;
  message: string;
}

export interface IBulkCreatePreviewAndImportDataModal {
  tableColumns: IColumn[];
  handleBulkCreateSelectedStep: () => void;
  bulkEmployeeResponse: IBulkUploadResponse | undefined;
  handleFileUpload: (file: UploadChangeParam<UploadFile<File>>) => void;
}

interface ICustomPreviewAndImportDataModalBody {
  filteredColumns: IColumn[];
  data: IBulkUploadResponse;
  handleFileUpload: (file: UploadChangeParam<UploadFile<File>>) => void;
}

export interface IBulkRequestParams {
  formDataObj: FormData;
  edu_unit_uid: string | null;
  calender_year: string | null;
}

export interface IBulkCreateUploadAndInstructionsModal {
  orgType: string;
  employeeDropdownList: IEmployeesDropdownApiResponseData | undefined;
  handleBulkCreateSelectedStep: () => void;
  handleEducationalUnitChange: (value: string | null) => void;
  handleOnDownload: () => void;
  handleFileUpload: (file: UploadChangeParam<UploadFile<File>>) => void;
  bulkCreateForm: FormInstance;
  establishmentYearsOptions: ISelctListProps[];
  handleBulkYearChange: (string) => void;
  isImportBtnDisabled: boolean;
}
