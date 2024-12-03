import { FormInstance } from "antd";
import { Dayjs } from "dayjs";

export interface IDayFormatResponse {
  success: boolean;
  data: IListProps[];
  message: string;
}

export interface IRows {
  end_time: Dayjs;
  start_time: Dayjs;
  key: string;
  name: string;
}

export interface IDayFormatCreatePayload {
  edu_unit_uid: ILabelValueProps;
  name: string;
  weekly_off: string[];
  rows: IRows[];
}

export interface IDayFormatSessions {
  name: string;
  start_time: string;
  end_time: string;
  session_type: string;
}

export interface ICreateDayFormatPayload {
  day_formats: {
    edu_unit_uid: string | null;
    name: string;
    weekly_off: string[];
  };
  day_format_sessions: IDayFormatSessions[];
}

export interface IDayFormatTogglePayload {
  day_formats: {
    status: string;
  };
}

export interface IDayFormatSettingsComponent {
  selectedEducationalUnit: string;
  handleEducationalUnit: (val: string) => void;
  educationalUnitData: ILabelValueProps[];
  dayFormatDetails?: IListProps;
  orgType: string;
}

export interface ISchemeContentProps {
  sideBarData: ILabelValueProps[];
  handleDayFormatClick: (uid: string) => void;
  tableData: IDayFormatSessions[];
  heading: string;
  footer: string;
  handleToggleSwitch: () => void;
  toggleSwitch: boolean;
  isActiveDashboard: boolean;
  isModalOpen: boolean;
  toggleModal: () => void;
  handleOnCancel: () => void;
  form: FormInstance<IDayFormatCreatePayload>;
  handleFormSubmit: (values: IDayFormatCreatePayload) => Promise<void>;
  selectedEducationalUnit: ILabelValueProps;
  orgType: string;
  formName: string;
  actionListArray: { key: string; value: string; modalTitle: string }[];
  isEditDeleteModalOpen: boolean;
  togglePopoverOpen: () => void;
  setSelectedAction: (action: string) => void;
  toggleEditDeleteModal: () => void;
  selectedAction: string;
  isOpen: boolean;
  isDeleteAction: boolean;
  handleOnEditSubmit: (values: IDayFormatCreatePayload) => Promise<void>; // Function to handle edit form submission
  handleOnDeleteSubmit: () => Promise<void>; // Function to handle delete submission
  dayFormatName: string; // Current day format name
  handleAddSession: (index: number) => void;
  handleAddRecess: (index: number) => void;
  handleDeleteRow: (index: number) => void;
  handleEndTimeChange: (index: number) => void;
  handleStartTimeChange: (index: number) => void;
  setIsSearchEmpty: React.Dispatch<React.SetStateAction<boolean>>;
  isSearchEmpty: boolean;
}

export interface ICreateDayFormatModal {
  form: FormInstance;
  formName: string;
  handleFormSubmit: (values: IDayFormatCreatePayload) => Promise<void>;
  selectedEducationalUnit: ILabelValueProps;
  setCalendarYear?: () => void;
  orgType: string;
  dayFormatName?: string;
  handleAddSession: (index: number) => void;
  handleAddRecess: (index: number) => void;
  handleDeleteRow: (index: number) => void;
  handleEndTimeChange: (index: number) => void;
  handleStartTimeChange: (index: number) => void;
}

export interface IActiveTabProps {
  key: string;
  isActiveDashboard: boolean;
  data: Ilist[];
  selectedEducationalUnit: ILabelValueProps;
  orgType: string;
}

export interface Ilist {
  id: string;
  type: string;
  attributes: IAttributes;
}

export interface IListProps {
  active: Ilist[];
  inactive: Ilist[];
}

export interface IEditModalResponse {
  data: { data: Ilist; success: boolean; message: string };
}

export interface IAttributes {
  uid: string;
  name: string;
  weekly_off: string[];
  edu_unit_uid: string;
  status: string;
  day_format_sessions: IDayFormatSessions[];
  is_deleteable: boolean;
  is_editable: boolean;
}

export interface ILabelValueProps {
  label: string;
  value: string;
}
