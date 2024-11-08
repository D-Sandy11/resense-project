export interface IProgramListComponentProps {
  toggleProdgramInfoModalOpen: () => void;
  isProdgramInfoModalOpen: boolean;
  handleFormSubmit: () => void;
  handleDraft: () => void;
}

type IProgramQualTitle = {
  id: string;
  type: string;
  attributes: {
    uid: string;
    qualification_title: string;
    org_uid: string;
    program_uid: string;
    additional_requirements: string[];
    total_program_credit: string | null;
    major_credit: string;
    minor_credit: string | null;
    applicable_for_class: number | null;
    advanced_qual_title_type: string | null;
    is_basic: boolean;
    order_no: number;
    is_default: boolean;
    created_by: string;
    updated_by: string | null;
  };
};

type IProgramAttributes = {
  display_status: string;
  uid: string;
  name: string;
  program_type: string;
  sub_type: string;
  blunode_program_code: string;
  status: string;
  bos_program: boolean;
  dept_uid_name: string;
  dept_uid: string;
  edu_level: string;
  commencement_year: string;
  is_deletable: boolean;
  is_editable: boolean;
  closure_year: string | null;
  edu_unit_uid_name: string | null;
  edu_unit_uid: string | null;
  program_duration: number;
  current_intake: number;
  program_qual_title: {
    data: IProgramQualTitle[];
  };
};

type IProgramListing = {
  id: string;
  type: string;
  attributes: IProgramAttributes;
};

type IProgramList = {
  active: IProgramListing[];
  draft: IProgramListing[];
  inactive: IProgramListing[];
};

type IDeptProgramColumns = ColumnType<IProgramListing> & {
  hidden?: boolean;
};

interface IFileAttributes {
  url: string;
  uid: string;
}

interface IUploadedFile {
  attributes: IFileAttributes;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
interface IValidationRule {
  required?: boolean;
  message?: string;
  validator?: (value: any) => Promise<void> | void;
}

export interface IColumnConfig {
  title: React.ReactNode;
  dataIndex: string;
  editable?: boolean;
  inputType?: string;
  validationRules?: IValidationRule[];
  selectOptions?: Array<{ value: string; label: string }>;
}

export interface IDocumentData {
  data: {
    id: string;
    type: string;
    attributes: {
      uid: string;
      file_name: string;
      url: string;
      resourceable_id: string;
      resourceable_type: string;
      org_uid: string;
      created_at: string;
      updated_at: string;
    };
  };
}

export interface IFormattedFile {
  uid: string;
  name: string;
  status: string;
  originFileObj?: File;
}
