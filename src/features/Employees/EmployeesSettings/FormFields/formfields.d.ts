import { TablePaginationConfig } from "antd";
interface ITableData {
  can_edit_label: boolean;
  can_edit_filterable: boolean;
  can_edit_sortable: boolean;
  can_edit_required: boolean;
  can_edit_included_in_create_emp_form: boolean;
  uid: string;
  key: string;
  label: string;
  filterable: string;
  sortable: string;
  required: string;
  included_in_create_emp_form: string;
}

interface IEditableCellProps extends React.HTMLAttributes<HTMLElement> {
  editing: boolean;
  dataIndex: string;
  title: React.ReactNode;
  inputType: "text" | "select";
  editable: boolean;
  children: React.ReactNode;
}

interface IFormFieldProps {
  columns: ColumnsType<ITableData>;
  form: FormInstance;
  cancel: () => void;
  onSearch: (value: string) => void;
  count?: number;
  onValuesChange?: (changedValues: IChangedValues) => void;
  pageSize: number;
  setPageSize: (values: number) => void;
  setCurrentPage: (values: number) => void;
  paginatedData: IEmployeeFormFieldAttributes[];
  filteredDataSource: ITableData[];
  handleTableChange: (
    _pagination: TablePaginationConfig | undefined,
    filters: Record<string, FilterValue | null>,
  ) => void;
  searchText: string;
}

interface IEditableCellProps extends React.HTMLAttributes<HTMLElement> {
  editing: boolean;
  dataIndex: string;
  title: string;
  inputType: "text" | "select";
  record: ITableData;
  index: number;
}

interface IEmployeeFormFieldAttributes extends ITableData {
  uid: string;
  can_edit_label: boolean;
  can_edit_filterable: boolean;
  can_edit_sortable: boolean;
  can_edit_required: boolean;
  can_edit_included_in_create_emp_form: boolean;
}

interface IEmployeeFormField {
  id: string;
  type: string;
  attributes: EmployeeFormFieldAttributes;
}

interface IApiResponse {
  success: boolean;
  data: IEmployeeFormField[];
  form_field: number;
  message: string;
}

interface IUpdateForm {
  label: string;
  is_filterable: boolean;
  is_sortable: boolean;
  is_required: boolean;
  included_in_create_emp_form: boolean;
}

export interface ICustomTableComponents {
  body: {
    cell: React.IEditableCellProps;
  };
}

interface IChangedValues {
  required?: typeof YES | typeof NO;
  included_in_create_emp_form?: typeof YES | typeof NO;
}
