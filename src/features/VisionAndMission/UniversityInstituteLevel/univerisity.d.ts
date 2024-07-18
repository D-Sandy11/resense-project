interface IMissionComponent {
  uid?: string;
  label: string;
  description: string;
  is_removable?: boolean;
}

interface IVisionAndMissionAttributes {
  uid: string;
  edu_unit_uid: string;
  from_year: string;
  to_year: string;
  vision: string;
  vision_approved_in: string;
  mission: string;
  mission_approved_in: string;
  can_update: boolean;
  can_freeze: boolean;
  can_unfreeze: boolean;
  can_delete: boolean;
  mission_components: IMissionComponent[];
}

interface IVisionAndMissionData {
  id: string;
  type: string;
  attributes: IVisionAndMissionAttributes;
}

interface IVisionAndMissionResponse {
  success: boolean;
  data: VisionAndMissionData;
  message: string;
}

interface IVisionAndMissionRequest {
  edu_unit_uid: string;
  from_year: string;
  to_year: string;
  vision: string;
  vision_approved_in?: string;
  mission: string;
  mission_approved_in?: string;
  mission_components?: IMissionComponent[];
}

interface IVisionAndMission {
  vision_and_mission: IVisionAndMissionRequest;
}

interface IUniversityComponentProps {
  formik: FormikProps<FormValues>;
  fromYearList?: IFromYeaProps[];
  toYearList?: ISelctListProps[];
  components: IMissionComponent[];
  selectedAction?: string;
  selectedEducationalist?: string;
  selectedEducationalistLabel?: string;
  handleAddComponent: () => void;
  handleRemoveComponent: (lebel: string) => void;
  handleComponentChange: (label: string, event: React.ChangeEvent<HTMLInputElement>) => void;
  handleEducationalistChange: (value: string, option: ISelctListProps) => void;
}

interface IUniverSityInstituteComponentProps {
  formik: FormikProps<FormValues>;
  data: IVisionAndMissionData[];
  educationalist: ISelctListProps[];
  fromYearList: IFromYeaProps[];
  toYearList?: ISelctListProps[];
  isModalOpen: boolean;
  toggleModalOpen: () => void;
  handleFormSubmit: () => void;
  handleOnCancel: () => void;
  components: IMissionComponent[];
  handleAddComponent: () => void;
  handleEducationalistChange: (value: string, option: ISelctListProps) => void;
  selectedEducationalist: string;
  selectedEducationalistLabel: string;
  handleRemoveComponent: (label: string) => void;
  handleComponentChange: (label: string, event: React.ChangeEvent<HTMLInputElement>) => void;
  selectedAction: string;
  handleDownloadReport: () => void;
  handleCreateModal: () => void;
  concatenatedYears: IConcatenateProps[];
}

export interface ISelctListProps {
  value: string;
  label: string;
}

export interface IFromYeaProps {
  value: string;
  label: string;
  to_year: ISelctListProps[];
}

export interface IEducationalUnitResponse {
  success: boolean;
  edu_unit_list: ISelctListProps[];
  message: string;
}

export interface IFetchUniversityRequest {
  uid: item.uid;
}

export interface IFetchEducational {
  edu_unit_uid: item.uid;
}

export interface IFetchAcademic {
  edu_unit_uid: item.uid;
}

type IFetchAcademicRequest = IFetchAcademic | "";
type IFetchEducationalRequest = IFetchEducational | "";
export interface IActionPopoverContainerUniversityProps {
  item: IVisionAndMissionData;
}

export interface IUniversityDeleteProps {
  item: IVisionAndMissionData;
  components: IMissionComponent[];
  selectedEducationalistLabel?: string;
}

export interface IAcademicYearResponse {
  success: boolean;
  data: {
    from_year: IFromYeaProps[];
  };
  message: string;
}

export interface IFreezeData {
  is_freeze: boolean;
}

export interface IFreezeRequest {
  vision_and_mission: IFreezeData;
}

interface IPermissions {
  can_update: boolean;
  can_freeze: boolean;
  can_unfreeze: boolean;
  can_delete: boolean;
}

interface IDownloadReportProps {
  formik: FormikProps<FormValues>;
  selectedEducationalist?: string;
  selectedEducationalistLabel: string;
  concatenatedYears: IConcatenateProps[];
}

interface IConcatenateProps {
  label: string;
  value: string;
  uid: string;
}

export interface IDownloadRequest {
  edu_unit_uid: string | undefined;
  vision_and_mission_uids: string[];
}

interface IDownloadReportResponse {
  success: boolean;
  data: [];
  can_create: boolean;
  message: string;
  file_path: string;
  file_name: string;
}
