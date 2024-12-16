export interface ITechnicalSkillModalModalProps {
  form: FormInstance;
  formName: string;
  isDeleteAction?: boolean;
  isEditAction?: boolean;
  isFreezeAction?: boolean;
  isVerifyAction?: boolean;
  title: string;
  handleFormSubmit: (values: ITechnicalSkillDetails) => void;
  initialValues?;
  onFileChange: (info: UploadChangeParam<UploadFile<File>>) => void;
  beforeUpload: (file: File) => void;
}

export interface ITechnicalSkillComponent {
  item?: {
    id: string;
    type: string;
    attributes: {
      uid: string;
      employee_uid: string;
      name: string;
      level: string;
      description: string;
      is_verified: boolean;
      is_freeze: boolean;
      number_of_documents: number;
    };
  };
  isCreateTechnicalSkill?: boolean; //handle to create technical skill actions
  openTechnicalSkillModal?: (flag: boolean) => void;
}

export interface IprogramActionList {
  isVerified: boolean;
  isFreeze: boolean;
}

export interface IDownloadDocumentProps {
  item: ITechnicalSkillMeta;
}

export interface IVerifyOrFreeze {
  is_verified?: boolean;
  is_freeze?: boolean;
}

export interface ITechnicalSkillComponentProps {
  handleOnDownloadReport: () => void;
  toggleBulkCreateModal: () => void;
  openTechnicalSkillModal: (open: boolean) => void;
  isOpenTechnicalSkillModal: boolean;
  handleOnDownload: () => Promise<void>;
  handleFileUpload: (info: UploadChangeParam<UploadFile<File>>) => Promise<void>;
  bulkTechnicalSkillResponse: BulkTechnicalSkillResponse | null;
  isBulkCreateModalOpen: boolean;
  isBulkCreateStep1: boolean;
  handleOnImportSubmit: () => void;
  handleBulkCreateSelectedStep: () => void;
  handleBulkCreateCancel: () => void;
  data: ITechnicalSkillMeta[];
}
