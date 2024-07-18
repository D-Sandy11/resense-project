// Common Props for all employee masters
export interface IFetchEmployeeRequest {
  uid: item.uid;
}

export interface IErrorResponse {
  success: false;
  error: unknown;
  message: string;
}

// Gender Props

export interface IGenderProps {
  formik: FormikProps<FormValues>;
  isModalOpen: boolean;
  dataSource: IGenderData[];
  toggleModalOpen: () => void;
  handleFormSubmit: () => void;
  handleOnCancel: () => void;
}
export interface IGenderType {
  gender: string;
}
export interface IGender {
  org_gender: IGenderType;
}

interface IGenderData {
  id: string;
  type: string;
  attributes: IGenderAttributes;
}

interface IGenderAttributes {
  gender: string;
  uid: string;
  is_editable: boolean;
  is_removable: boolean;
}

export interface IGenderResponse {
  success: boolean;
  data: IGenderData[];
  message: string;
}

export interface IShowGenderResponse {
  success: boolean;
  data: IGenderData;
  message: string;
}

export interface IGenderModalProps {
  formik: FormikProps<FormValues>;
}

export interface IActionPopoverContainerGenderProps {
  item: IGenderData;
}

export interface IGenderColumn {
  title: string;
  dataIndex?: string | string[];
  key: string;
  render?: (text: string, item: IGenderData) => JSX.Element;
}

export type ApiGendertResponse = IGenderResponse | IErrorResponse;

// Designation Props

export interface IDesignationProps {
  formik: FormikProps<FormValues>;
  data: IDataType[];
  isModalOpen: boolean;
  dataSource: IDesignationData[];
  toggleModalOpen: () => void;
  handleFormSubmit: () => void;
  isLoading: boolean;
  isReordering: boolean;
  handleRowReorder: (IDataType) => void;
  handleReorderButtonClick: () => void;
  handleDoneButtonClick: () => void;
  handleCancelButtonClick: () => void;
  handleOnCancel: () => void;
}

export interface IDesignationType {
  designation: string;
}
export interface IDesignation {
  designation: IDesignationType;
}
interface IDesignationReOrder {
  designation: {
    uids: string[];
  };
}

interface IDesignationAttributes {
  uid: string;
  designation: string;
  order: number | null;
  created_by: string;
  updated_by: string | null;
  created_at: string;
  updated_at: string;
  is_deletable: boolean;
  is_editable: boolean;
}

interface IDesignationData {
  id: string;
  type: string;
  attributes: DesignationAttributes;
}

export interface IDesignationResponse {
  success: boolean;
  data: DesignationData;
  message: string;
}

export interface IDesignationColumn {
  title: string;
  dataIndex?: string | string[];
  key: string;
  render?: (text: string, item: IDesignationData) => JSX.Element;
}

export interface IDataType {
  [key: string]: UniqueIdentifier;
  // key: string;
  designation: string;
}

export interface IActionPopoverContainerDesignationProps {
  item: IDesignationData;
}

export type ApiDesignationtResponse = IDesignationResponse | IErrorResponse;

// Appointment Props --------------------

interface ICommonType {
  // Common properties shared by all types
  id: string;
  type: string;
}

export interface IAppointmentType {
  appt_type: string;
}
export interface IAppointment {
  appointment_type: IAppointmentType;
}

interface IAppointmentAttributes {
  appt_type: string;
  uid: string;
  is_removable: boolean;
}

interface IAppointmentData {
  id: string;
  type: string;
  attributes: IAppointmentAttributes;
}

export interface IAppointmentProps {
  formik: FormikProps<FormValues>;
  isModalOpen: boolean;
  dataSource: IAppointmentData[];
  toggleModalOpen: () => void;
  handleFormSubmit: () => void;
  isLoading: boolean;
  handleOnCancel: () => void;
}

export interface IAppointmentColumnData {
  id: string;
  type: string;
  attributes: {
    appt_type: string;
    uid: string;
    is_removable: boolean;
  };
}

export interface IAppointmentResponse {
  success: boolean;
  data: IAppointmentData[];
  message: string;
}

export interface IShowAppointmentResponse {
  success: boolean;
  data: IAppointmentData;
  message: string;
}

export type ApiAppointmentResponse = IAppointmentResponse | IErrorResponse;

export interface IActionPopoverContainerAppointmentProps {
  item: IAppointmentColumnData;
}

export interface IAppointmentColumn {
  title: string;
  dataIndex?: string | string[];
  key: string;
  render?: (text: string, item: IAppointmentData) => JSX.Element;
}

interface IConfirmDeleteModal {
  value: string;
  type: string;
}
