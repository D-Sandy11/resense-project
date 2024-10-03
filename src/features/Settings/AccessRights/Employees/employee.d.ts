/* eslint-disable @typescript-eslint/no-explicit-any */
export interface IParamsData {
  searchValue: string;
  currentPage: number;
  pageSize: number;
  filterString: string;
}

interface IEmployee {
  uid: string;
  name: string;
  code: string | null;
}

interface IEmployeeResponse {
  success: boolean;
  employees: IEmployee[];
  message: string;
}

export interface IEmployeeComponent {
  employeesList: IEmployeeApiResponseData[] | [];
  employeeCount: IEmployeeCount | undefined;
  isLoading: boolean;
  handleOnSearch: (values: string) => void;
  selectedRowKeys: React.Key[];
  onSelectChange: (keys: React.Key[]) => void;
  filteredColumns: IColumn[];
  handleTableChange: (pagination: { current: number; pageSize: number }, filters: Record<string, string[]>) => void;
  pageSize: number;
  isModalOpen: boolean;
  handleOnSubmit: () => void;
  handleOnCancel: () => void;
  multipleEmployeesList: IEmployeeResponse;
  handleOnAssignAccessEmployee: () => void;
  getAccessRightsData: (values: any) => void;
  accessRightsData: any;
}

export interface IAccessEmployeeColumns {
  key: string;
  title: string;
  align?: string;
  dataIndex?: string[] | string;
  render?: unknown;
}

export interface IFilterValues {
  column: string;
  value: string[];
}

export interface IEmployeeModalBody {
  multipleEmployeesList?: IEmployeeResponse;
  selectedRowKeys?: React.Key[];
  getAccessRightsData?: (values: any) => void;
  accessRightsData?: any;
}

export interface IEmployeeComponent {
  employeesList: IEmployeeApiResponseData[] | [];
  employeeCount: IEmployeeCount | undefined;
  isLoading: boolean;
  handleOnSearch: (values: string) => void;
  selectedRowKeys: React.Key[];
  onSelectChange: (keys: React.Key[]) => void;
  filteredColumns: IColumn[];
  handleTableChange: (pagination: { current: number; pageSize: number }, filters: Record<string, string[]>) => void;
  pageSize: number;
  isModalOpen: boolean;
  handleOnSubmit: () => void;
  handleOnCancel: () => void;
  multipleEmployeesList: IEmployeeResponse;
  handleOnAssignAccessEmployee: () => void;
  toggleModal: () => void;
}

export interface IEmployeeModalBody {
  multipleEmployeesList?: IEmployeeResponse;
  selectedRowKeys?: React.Key[];
  toggleModal: () => void;
}
