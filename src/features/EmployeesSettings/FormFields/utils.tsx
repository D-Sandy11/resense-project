import { AntdButton } from "@/core/AntdWrappers";
import { ITableData } from "./formfields";

export const dataSource = [
  {
    key: "1",
    label: "First Name",
    filterable: "No",
    sortable: "Yes*",
    required: "Yes*",
    included: "Yes*",
    edit: "Edit",
  },
  {
    key: "2",
    label: "Middle Name",
    filterable: "No",
    sortable: "No",
    required: "No",
    included: "Yes*",
    edit: "Edit",
  },
  {
    key: "3",
    label: "Last Name",
    filterable: "Yes",
    sortable: "Yes",
    required: "No",
    included: "Yes*",
    edit: "Edit",
  },
];

export const columns = [
  {
    title: "Label",
    dataIndex: "label",
    key: "label",
  },
  {
    title: "Filterable",
    dataIndex: "filterable",
    key: "filterable",
    filters: [
      { text: "Yes", value: "Yes" },
      { text: "No", value: "No" },
    ],
    onFilter: (value: string, record: ITableData) => record.filterable.includes(value),
  },
  {
    title: "Sortable",
    dataIndex: "sortable",
    key: "sortable",
    filters: [
      { text: "Yes", value: "Yes" },
      { text: "No", value: "No" },
    ],
    onFilter: (value: string, record: ITableData) => record.sortable.includes(value),
  },
  {
    title: "Required",
    dataIndex: "required",
    key: "required",
    filters: [
      { text: "Yes", value: "Yes" },
      { text: "No", value: "No" },
    ],
    onFilter: (value: string, record: ITableData) => record.required.includes(value),
  },
  {
    title: "Included in Create Employee Form",
    dataIndex: "included",
    key: "included",
  },
  {
    title: "Edit",
    dataIndex: "edit",
    key: "edit",
    render: (text: string) => <AntdButton type="link">{text}</AntdButton>,
  },
];
