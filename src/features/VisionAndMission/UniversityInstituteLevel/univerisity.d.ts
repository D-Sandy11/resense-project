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
  // documents?: []; if needed it should be used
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
  edu_unit_uid: string;
  from_year: string;
  to_year: string;
  vision: string;
  vision_approved_in?: string;
  mission: string;
  mission_approved_in?: string;
  mission_components?: IMissionComponent[];
  documents?: [];
}

interface IVisionAndMission {
  vision_and_mission: IVisionAndMissionRequest;
}

interface IFileElement {
  uid: string;
  file_name: string;
  url: string;
  created_at: string;
  updated_at: string;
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
  beforeUpload?: (file: File) => void;
  handleUploadFile?: (info: UploadChangeParamvoid<UploadFile<File>>, visionMissionUid: string) => void;
  handleDeleteFile: (filePath: string, documentUid: string) => void;
  handleDownloadFile: (filePath: string) => void;
  filesListArray?: any;
  onFileChange: any;
  handleViewFileClick: (doc: string) => void;
  uid?: string;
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
  beforeUpload: (file: File) => void;
  handleUploadFile: (info: UploadChangeParamvoid<UploadFile<File>>, visionMissionUid: string) => void;
  handleDeleteFile: (filePath: string, documentUid: string) => void;
  handleDownloadFile: (filePath: string) => void;
  filesListArray: any;
  onFileChange: any;
  canCreate?: boolean;
  handleViewFileClick: (doc: string) => void;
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
  edu_unit_uid?: item.uid;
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
  formik: FormikProps<FormValues>;
  components: IMissionComponent[];
  selectedEducationalistLabel?: string;
  handleDownloadFile: (filePath: string) => void;
  filesListArray?: any;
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

interface IDocument {
  id: string;
  type: string;
  attributes: {
    file_name: string;
    org_uid: string;
    resourceable_id: string;
    resourceable_type: string;
    uid: string;
    url: string;
  };
}

interface IDocumentAttributes {
  attributes: {
    url: string;
    file_name: string;
    uid: string;
  };
}

interface UploadedFile {
  uid: string;
  name: string;
  status: string | undefined;
  originFileObj: File;
}

interface IDocumentsPathArray {
  documentName: string;
  documentPath: string;
}
