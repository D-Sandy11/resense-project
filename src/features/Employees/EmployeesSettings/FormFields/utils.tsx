import React from "react";

import { AntdForm, AntdInput, AntdSelect, AntdTypography } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

import { IEditableCellProps, ITableData } from "@/features/Employees/EmployeesSettings/FormFields/formfields";
import { NO, SELECT, YES } from "./conatants";

export const getColumns = (
  isEditing: (record: ITableData) => boolean,
  edit: (record: Partial<ITableData> & { key: React.Key }) => void,
  save: (key: React.Key) => Promise<void>,
  cancel: () => void,
) => [
  {
    title: translator("employeeFormFields.label"),
    dataIndex: "label",
    editable: true,
  },
  {
    title: translator("employeeFormFields.filterable"),
    dataIndex: "filterable",
    editable: true,
    filters: [
      { text: YES, value: YES },
      { text: NO, value: NO },
    ],
    onFilter: (value: string, record: ITableData) => record.filterable.includes(value),
  },
  {
    title: translator("employeeFormFields.sortable"),
    dataIndex: "sortable",
    editable: true,
    filters: [
      { text: YES, value: YES },
      { text: NO, value: NO },
    ],
    onFilter: (value: string, record: ITableData) => record.sortable.includes(value),
  },
  {
    title: translator("employeeFormFields.required"),
    dataIndex: "required",
    editable: true,
    filters: [
      { text: YES, value: YES },
      { text: NO, value: NO },
    ],
    onFilter: (value: string, record: ITableData) => record.required.includes(value),
  },
  {
    title: translator("employeeFormFields.included"),
    dataIndex: "included_in_create_emp_form",
    editable: true,
    filters: [
      { text: YES, value: YES },
      { text: NO, value: NO },
    ],
    onFilter: (value: string, record: ITableData) => record.included_in_create_emp_form.includes(value),
  },
  {
    title: translator("employeeFormFields.action"),
    dataIndex: "action",
    render: (_: string, record: ITableData) => {
      const editable = isEditing(record);
      const allFieldsRequired =
        record.can_edit_label ||
        record.can_edit_filterable ||
        record.can_edit_sortable ||
        record.can_edit_required ||
        record.can_edit_included_in_create_emp_form;
      return editable ? (
        <>
          <AntdTypography.Link onClick={() => save(record.key)} style={{ marginRight: 8 }}>
            {translator("employeeFormFields.save")}
          </AntdTypography.Link>
          <AntdTypography.Link onClick={cancel}>{translator("employeeFormFields.cancel")}</AntdTypography.Link>
        </>
      ) : (
        allFieldsRequired && (
          <AntdTypography.Link disabled={isEditing(record)} onClick={() => edit(record)}>
            {translator("employeeFormFields.edit")}
          </AntdTypography.Link>
        )
      );
    },
  },
];

export const editableCell: React.FC<IEditableCellProps> = ({
  editing,
  dataIndex,
  title,
  inputType,
  editable,
  children,
  ...restProps
}) => {
  let inputNode: React.ReactNode;

  const selectOptions = [
    { value: YES, label: translator("employeeFormFields.yes") },
    { value: NO, label: translator("employeeFormFields.no") },
  ];

  if (inputType === SELECT) {
    inputNode = <AntdSelect disabled={!editable} options={selectOptions}></AntdSelect>;
  } else {
    inputNode = <AntdInput disabled={!editable} />;
  }

  return (
    // TODO cannot use Antd component here td must be used
    <td {...restProps}>
      {editing ? (
        <AntdForm.Item
          name={dataIndex}
          style={{ margin: 0 }}
          rules={[{ required: true, message: translator("employeeFormFields.pleaseInput") + ` ${title}` }]}
        >
          {inputNode}
        </AntdForm.Item>
      ) : (
        children
      )}
    </td>
  );
};
