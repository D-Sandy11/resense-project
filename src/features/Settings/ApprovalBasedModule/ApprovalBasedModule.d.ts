import { FormInstance } from "antd";

export interface IApprovalList {
  isModalOpen: boolean;
  selectedRecord: IModuleData | null;
  approvalBasedData: IModuleData[];
  employeeDetails: IEmployeeDetailsResponse | undefined;
  positionDetails: IPositionListResponse | undefined;
  approvalListData: IApprovalBasedModuleUpdateResponse | undefined;
  handleEdit: (record: IModuleData) => void;
  handleSave: (values: IValueResponse) => void;
  handleCancel: () => void;
  form: FormInstance;
  attributesData: ApprovalListDataAttributes;
}

export interface IApprovalBasedModuleComponentProps {
  handleCancelButton: () => void;
  isModalVisible: boolean;
  toggleModal: () => void;
}

interface IApprovalRole {
  id: string;
  type: string;
  attributes: {
    uid: string;
    approval_based_module_uid: string;
    org_uid: string;
    user_type: string | null;
    role_name: string;
    roleable_type: string | null;
    roleable_id: string | null;
    order: number | null;
    roleable_name: string | null;
  };
}

interface IModuleAttributes {
  uid: string;
  org_uid: string;
  name: string;
  is_issuer_required: boolean;
  is_approver_required: boolean;
  is_multi_request_allowed: boolean;
  requester: {
    data: IApprovalRole[];
  };
  approver: {
    data: IApprovalRole[] | null;
  };
  issuer: {
    data: IApprovalRole[] | null;
  };
  to_set: boolean;
  no_of_pending_request: number;
}

interface IApprovalBasedModule {
  id?: string;
  type?: string;
  attributes: ModuleAttributes;
}

export interface IApprovalBasedModuleResponse {
  success: boolean;
  data: ApprovalBasedModule[];
  message: string;
}

export interface IApprovalBasedModuleUpdateResponse {
  success: boolean;
  data: ApprovalBasedModule;
  message: string;
}
export interface IApprovalProcessFormProps {
  approvalListData: IApprovalBasedModuleUpdateResponse | undefined;
  employeeDetails: IEmployeeDetailsResponse | undefined;
  positionDetails: IPositionListResponse | undefined;
  form: FormInstance;
  handleSubmit: (values: IValueResponse) => void;
}

interface IEmployeeDetail {
  value: string;
  label: string;
}

export interface IEmployeeDetailsResponse {
  success: boolean;
  data: {
    employee_details: IEmployeeDetail[];
  };
  message: string;
}

interface IPositionDetail {
  value: string;
  label: string;
}

export interface IPositionListResponse {
  success: boolean;
  data: {
    position_list: IPositionDetail[];
  };
  message: string;
}

export interface IUpdateApprovalBasedModuleRequest {
  approval_based_module: {
    requester: IRequester[];
    approver?: IApprover[];
    issuer?: IIssuer[];
    to_delete?: string[];
  };
}

interface IRequester {
  user_type?: string;
  roleable_type?: string;
  roleable_id?: string;
}

interface IApprover {
  roleable_type: string;
  roleable_id: string;
  order: string;
}

interface IIssuer {
  roleable_type: string;
  roleable_id: string;
}

export interface IValueResponse {
  approver: string;
  approverEmployee1: string[];
  approverEmployee2: string[];
  approverPosition1: string[];
  approverPosition2: string[];
  issuerEmployee: string[];
  issuerPosition: string[];
  requester: string;
  requesterEmployee: string[];
  requesterPosition: string[];
}

export interface IRole {
  attributes: {
    user_type: string;
  };
}

interface IModuleAttributes {
  uid: string;
  name: string;
  requester?: {
    data: IRole[];
  };
  approver?: {
    data: IRole[];
  };
  issuer?: {
    data: IRole[];
  };
}

interface IModule {
  attributes: IModuleAttributes;
}

export interface IUserTypeRole {
  user_type: string;
}

interface IRoleableTypeRole {
  roleable_type: string;
  roleable_id: string;
}

type IRequesterRole = IUserTypeRole | IRoleableTypeRole;

export interface IRequesterData {
  attributes: {
    roleable_type: string;
    roleable_id: string | number; // Adjust the type based on your data structure
  };
}

export interface IApproverData {
  id: string;
  type: string;
  attributes: {
    order: number; // Ensure this is typed as a number
    roleable_name: string;
    roleable_type: string;
    roleable_id: string;
  };
}

export interface IValueResponse {
  [key: string]: string[]; // Assuming values are arrays of strings
}

interface IRequesterAttributes {
  roleable_id: string | number; // Adjust based on actual data
}

export interface IRequesterItem {
  attributes: RequesterAttributes;
}

interface IApprovalListDataAttributes {
  requester: {
    data: RequesterItem[];
  };
}

export interface IApprovalListData {
  data?: {
    attributes?: ApprovalListDataAttributes;
  };
}

export interface IinitialValues {
  requester: string;
  approver: string;
  issuer: string;
}

export interface ITransformedValues {
  approval_based_module: {
    requester: IRequesterRole[];
    approver: IApproverOrIssuerRole[];
    issuer: IApproverOrIssuerRole[];
    to_delete: string[];
  };
  // Add other properties as needed
}

export interface IApproverOrIssuerRole {
  roleable_type: string;
  roleable_id: string;
  order?: string;
}

export interface IRoleableId {
  attributes: {
    roleable_name: string | null;
  };
}

export interface IApproverDataOrder {
  attributes: {
    order: number;
  };
}

export interface IModuleData {
  key?: string;
  requester?: IRequester[];
  moduleName: string;
  requester: string[];
  approver: string[];
  issuer: string[];
}

export interface Iitem {
  attributes: {
    roleable_id: string;
    uid: string;
    role: string;
  };
}
