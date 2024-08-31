export interface IParamsData {
  searchValue: string;
  currentPage: number;
  pageSize: number;
  filterString: string;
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
}

export interface IAccessEmployeeColumns {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  render?: unknown;
}

export interface IFilterValues {
  column: string;
  value: string[];
}
