export interface IEmployeeApiResponseAttributes {
  id: string;
  uid: string;
  user_org_uid: string;
  display_name: string;
  employee_number: string;
  educational_name: string;
  department: string;
  personal_email: string;
  employment_status: null;
  login_status: string;
}

export interface ISendInvitationsResponse {
  success: boolean;
  data: IEmployeeData[];
  message: string;
}

export interface IEmployeeLoginColumns {
  key: string;
  title?: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  sorter?: boolean;
  onCell: () => {
    style: {
      minWidth: number;
    };
  };
  width?: number;
  checked?: boolean;
  filters?: { text: string; value: string }[];
  render?: unknown;
  visibility?: "default" | "freeze" | "selectable";
}

export interface IParamsData {
  searchValue: string;
  currentPage: number;
  pageSize: number;
  filterString: string;
  sortString: string;
}

export interface IEmployeeCount {
  total_active_employees: number;
  active_teaching_staff: number;
  active_non_teaching_staff: number;
  total_employees: number;
}

export interface IEmployeeLoginsComponent {
  handleCreateClick: () => void;
  employeesList: IEmployeeApiResponseData[] | [];
  employeeCount: IEmployeeCount | undefined;
  isLoading: boolean;
  handleOnSearch: (values: string) => void;
  selectedRowKeys: React.Key[];
  onSelectChange: (keys: React.Key[]) => void;
  filteredColumns: IColumn[];
  setCurrentPage: (values: number) => void;
  handleTableChange: (
    pagination: { current: number; pageSize: number },
    filters: Record<string, string[]>,
    sorter: { field: string[]; order: string },
  ) => void;
  setPageSize: (values: number) => void;
  pageSize: number;
}

export interface IDropdownValues {
  value: string;
  label: string;
  is_seeded?: boolean;
  type?: string;
}

export interface IUpdateEmployeeLoginEmailRequest {
  uid: string;
  personal_email: string;
}

interface ISendInvitationsRequest {
  employee: {
    employee_user_org_uids: string[];
  };
}

export interface IEmployeeApiResponseData {
  id: string;
  type: string;
  attributes: IEmployeeApiResponseAttributes;
}

export interface IEmployeeApiResponse {
  success: true;
  data: IEmployeeApiResponseData[];
  count?: {
    total_active_employees: number;
    active_teaching_staff: number;
    active_non_teaching_staff: number;
    total_employees: number;
  };
  employee_form_fields?: IEmployeeFormFieldsResponse;
  message: string;
}

export interface IEmployeeLoginsComponentProps {
  employeesList: IEmployeeApiResponseData[] | [];
  employeeCount: IEmployeeCount | undefined;
  isLoading: boolean;
  handleOnSearch: (value: string) => void;
  handleTableChange: (
    pagination: { current: number; pageSize: number },
    filters: Record<string, string[]>,
    sorter: { field: string[]; order: string },
  ) => void;
  handleOnApply: (keys: string[], column: string) => void;
  handleSendInvitationClick: () => void;
  isButtonEnabled: boolean;
  selectedRowKeys: React.Key[];
  onSelectChange: (newSelectedRowKeys: React.Key[]) => void;
  filteredColumns: IColumn[];
  availableFilterColumns?: IFilterColumns[];
  checkedList?: string[];
  setCheckedList?: (values: string[]) => void;
  tableColumns: IEmployeeLoginColumns[];
  setCurrentPage: (page: number) => void;
  setPageSize: (size: number) => void;
  pageSize: number;
}

export interface IEmployeeLoginModalBodyProps {
  formName: string;
  form: AntdFormInstance;
  itemAttributes: IEmployeeApiResponseAttributes;
  handleOnSubmit?: (values: { editableEmail: string }) => void;
  emailValue: string;
}
