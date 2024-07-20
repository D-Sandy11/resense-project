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
