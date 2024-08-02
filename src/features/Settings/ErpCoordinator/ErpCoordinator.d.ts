/* eslint-disable @typescript-eslint/no-explicit-any */
// components types

export interface IEditDeleteErpCoordinatorFormValues {
  name: string;
  coordinatorType?: string;
  from: string | null;
  documents?: IFileElement[];
  newDocuments?: File[];
  to?: string | null;
  employeeUid: string;
  numberOfDocuments: number;
  joiningDate: string | null;
}

// TODO: use proper function types instead of any
export interface IErpCoordinatorComponent {
  formik: FormikProps<IEditDeleteErpCoordinatorFormValues>;
  erpCoordinatorType: string;
  selectedAction?: string;
  onFileChange: any;
  beforeUpload: any;
  handleViewFileClick: any;
  handleDeleteFile: any;
  // handleRemoveFile: any;
}

// api types

interface IErpCoordinatorData {
  attributes: {
    uid: string;
    employee_name: string;
    employee_number: string;
    from_date: string;
    to_date: string;
    status: string;
    employee_uid: string;
    org_id: string;
    number_of_documents: number;
    academic_coordinator_type?: string;
    employee_joining_date: string;
  };
}

interface IErpCoordinatorsListRequest {
  erp_coordinator_type: string;
  org_uid: string;
}

interface IErpCoordinatorsListResponse {
  data: IErpCoordinatorData[];
  message: string;
  success: boolean;
}

interface IErpCoordinatorShowRequest {
  uid: string;
}

interface IErpCoordinatorShowResponse {
  data: IErpCoordinatorData;
  message: string;
  success: boolean;
}

interface IErpCoordinatorsUsersListData {
  employee_details: [
    {
      value: string;
      label: string;
    },
  ];
}

interface IErpCoordinatorsUsersListResponse {
  data: employee_details;
  message: string;
  success: boolean;
}

interface IAddErpCoordinatorRequest {
  erp_coordinator: {
    org_uid: string;
    employee_uid: string;
    erp_coordinator_type: string;
    from_date: string | null;
    to_date: string | null;
  };
}

interface IAddErpCoordinatorResponse {
  data: IErpCoordinatorData;
  message: string;
  success: boolean;
}

interface IUpdateErpCoordinatorRequest {
  erpCoordinatorData: {
    erp_coordinator: {
      from_date: string | null;
      to_date: string | null | undefined;
    };
  };
  uid: string;
}

interface IUpdateErpCoordinatorResponse {
  [x: string]: any;
  data: IErpCoordinatorData;
  message: string;
  success: boolean;
}

interface IDeleteErpCoordinatorResponse {
  data: IErpCoordinatorData;
  message: string;
  success: boolean;
}

interface IErpCoordinatorActionPopoverContainer {
  rowData: IErpCoordinatorData;
}
