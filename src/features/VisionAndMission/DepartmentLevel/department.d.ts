/* eslint-disable @typescript-eslint/no-explicit-any */

interface IMissionComponent {
  uid?: string;
  label: string;
  description: string;
  is_removable?: boolean;
}

interface IVisionAndMissionAttributes {
  uid: string;
  edu_unit_uid: string;
  dept_uid: string;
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
  number_of_documents: number;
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
  can_create: boolean;
  message: string;
}

interface IVisionAndMissionRequest {
  edu_unit_uid?: string;
  dept_uid: string;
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

interface IDeaprtmentProps {
  formik: FormikProps<FormValues>;
  fromYearList?: IFromYeaProps[];
  toYearList?: ISelctListProps[];
  components: IMissionComponent[];
  selectedAction?: string;
  departments?: IDepartmentListProps[];
  selectedEducationalist?: string;
  selectedEducationalistLabel?: string;
  selectedDepartmentLabel?: string;
  selectedDepartmentValue?: string;
  handleEduUnitChange?: (value: string, option: IEducationalProps) => void;
  handleAddComponent: () => void;
  handleRemoveComponent: (lebel: string) => void;
  handleComponentChange: (label: string, event: React.ChangeEvent<HTMLInputElement>) => void;
  handleEducationalistChange: (value: string, option: ISelctListProps) => void;
  handleUploadFile?: (info: UploadChangeParamvoid<UploadFile<File>>, visionMissionUid: string) => void;
  handleDepartmentChange?: (value: string, option: IDepartmentListProps) => void;
  handleDeleteFile: (filePath: string, documentUid: string) => void;
  handleDownloadFile: (filePath: string) => void;
  handleViewFileClick: (doc: string) => void;
  beforeUpload?: (file: File) => void;
  onFileChange: any; // TODO
  uid?: string;
  filesListArray?: any; // TODO
}

interface IDeaprtmentComponentProps {
  formik: FormikProps<FormValues>;
  data: IVisionAndMissionData[];
  educationalist: IEducationalProps[];
  departments: IDepartmentListProps[];
  fromYearList: IFromYeaProps[];
  toYearList?: ISelctListProps[];
  isModalOpen: boolean;
  toggleModalOpen: () => void;
  handleFormSubmit: () => void;
  handleOnCancel: () => void;
  components: IMissionComponent[];
  handleAddComponent: () => void;
  handleEducationalistChange: (value: string, option: ISelctListProps) => void;
  selectedEducationalist?: string;
  selectedEducationalistLabel: string;
  handleRemoveComponent: (label: string) => void;
  handleComponentChange: (label: string, event: React.ChangeEvent<HTMLInputElement>) => void;
  handleEduUnitChange: (value: string, option: IEducationalProps) => void;
  handleDepartmentChange: (value: string, option: IDepartmentListProps) => void;
  selectedDepartmentLabel: string;
  selectedDepartmentValue: string;
  selectedAction: string;
  handleDownloadReport: () => void;
  handleCreateModal: () => void;
  concatenatedYears: IConcatenateProps[];
  beforeUpload: (file: File) => void;
  handleUploadFile: (info: UploadChangeParamvoid<UploadFile<File>>, visionMissionUid: string) => void;
  handleDeleteFile: (filePath: string, documentUid: string) => void;
  handleDownloadFile: (filePath: string) => void;
  filesListArray: any; // TODO
  onFileChange: any; // TODO
  handleViewFileClick: (doc: string) => void;
  canCreate?: boolean;
  departmentList: ISelctListProps[];
}

export interface ISelctListProps {
  value: string;
  label: string;
}

export interface IDepartmentListProps {
  value: string;
  label: string;
  type?: string;
}

export interface IFromYeaProps {
  value: string;
  label: string;
  to_year: ISelctListProps[];
}

export interface IEducationalProps {
  value: string;
  label: string;
  departments: IDepartmentListProps[];
  is_department_exist: boolean;
}

export interface IEducationalUnitResponse {
  success: boolean;
  edu_unit_list: IEducationalProps[];
  message: string;
}

interface IDepartmentResponseProps {
  department_list: ISelctListProps[];
}
export interface IDepartmentResponse {
  success: boolean;
  data: IDepartmentResponseProps;
  message: string;
}
export interface IFetchUniversityRequest {
  uid: item.uid;
  dept_uid: item.dept_uid;
}

export interface IFetchEducationalRequest {
  edu_unit_uid?: item.uid;
  dept_uid?: item.dept_uid;
}

export interface IFetchAcademicRequest {
  edu_unit_uid?: item.uid;
  dept_uid?: item.dept_uid;
}

export interface IActionPopoverContainerDepartmentProps {
  item: IVisionAndMissionData;
}

export interface IDepartmentDeleteProps {
  item: IVisionAndMissionData;
  components: IMissionComponent[];
  selectedEducationalistLabel?: string;
  selectedDepartmentLabel?: string;
  handleDownloadFile: (filePath: string) => void;
  filesListArray?: any; // TODO
  handleViewFileClick: (doc: string) => void;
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

interface IConcatenateProps {
  label: string;
  value: string;
  uid: string;
}

interface IDownloadReportProps {
  formik: FormikProps<FormValues>;
  selectedDepartmentLabel: string;
  selectedDepartmentValue: string;
  selectedEducationalist?: string;
  selectedEducationalistLabel: string;
  concatenatedYears: IConcatenateProps[];
}

export interface IDownloadInitalValuesPrps {
  edu_unit_uid: string;
  dept_uid: string;
  academicYears: string[];
}

export interface IDownloadRequest {
  edu_unit_uid: string | undefined;
  dept_uid: string | undefined;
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

interface IDocument {
  id: string;
  type: string;
  attributes: {
    created_at: string;
    file_name: string;
    org_uid: string;
    resourceable_id: string;
    resourceable_type: string;
    uid: string;
    updated_at: string;
    url: string;
  };
}

interface IDocumentFiles {
  [key: string]: IDocumentAttributes[];
}
interface IDocumentAttributes {
  attributes: {
    url: string;
    file_name: string;
    uid: string;
  };
}

interface IUploadedFile {
  uid: string;
  name: string;
  status: string | undefined;
  originFileObj: File;
}

interface IDocumentsPathArray {
  documentName: string;
  documentPath: string;
}
