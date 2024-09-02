/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import type { ColumnType } from "antd/es/table";
import { AntdButton, AntdSpace, AntdTypography } from "@/core/AntdWrappers";
import { DeleteOutlined, PlusOutlined } from "@/core/AntdIconsWrappers";
import { EditableRow, EditableCell } from "@/features/Settings/Programs/SharedComponents/EditableRowsCells";
import { CustomTable } from "@/shared/CustomTable";

interface EditableColumnType<T> extends ColumnType<T> {
  editable?: boolean;
  inputType?: string;
  selectOptions?: Array<{ label: string; value: any }>;
  placeholderOptions?: Array<{ label: string; value: any }>;
}

interface CustomEditableRowTableProps<T> {
  initialDataSource: T[];
  columns: EditableColumnType<T>[];
  handleSave: (row: T) => void;
  rowKey?: string;
  className?: string;
  showActions?: boolean;
  handleDelete?: any;
  enableRowSelection?: boolean;
  showAddItem?: boolean;
}

const rowSelection = {
  onChange: (selectedRowKeys: React.Key[], selectedRows: any[]) => {
    console.log(`selectedRowKeys: ${selectedRowKeys}`, "selectedRows: ", selectedRows);
  },
  getCheckboxProps: (record: any) => ({
    disabled: record.name === "Disabled User",
    name: record.name,
  }),
};

export const CustomEditableRowTable = <T extends object>({
  initialDataSource,
  columns,
  handleSave,
  rowKey = "key",
  className = "",
  handleDelete,
  showActions = true,
  enableRowSelection = true,
  showAddItem = true,
  ...otherProps
}: CustomEditableRowTableProps<T>) => {
  const [selectionType] = useState<"radio">("radio");
  const [dataSource, setDataSource] = useState<T[]>(initialDataSource);

  const handleAdd = () => {
    // eslint-disable-next-line no-unsafe-optional-chaining
    const maxKey = dataSource?.length > 0 ? Math.max(...dataSource?.map((item: any) => (item as any)[rowKey])) : 0;
    const newRow: any = { [rowKey]: maxKey + 1 };
    setDataSource([...dataSource, newRow]);
  };

  // const handleDelete = (key: string) => {
  //   setDataSource(dataSource.filter((item) => (item as any)[rowKey] !== key));
  // };

  //ToDO Need to add dyamic selection for onSelectChange
  const onSelectChange = (value: string, record: T, dataIndex: string) => {
    // Call handleSave whenever a value is selected in a dropdown
    const row = { ...record, [dataIndex]: value };
    handleSave(row);

    // If the value is "Present", add a new row
    if (value === "Present") {
      handleAdd();
    }
  };

  const components = {
    body: {
      row: EditableRow,
      cell: EditableCell,
    },
  };

  const mergedColumns = columns.map((col) => {
    if (!col.editable) {
      return col;
    }

    return {
      ...col,
      onCell: (record: T) => ({
        record,
        editable: col.editable,
        dataIndex: col.dataIndex,
        title: col.title,
        handleSave,
        inputType: col.inputType || "text",
        selectOptions: col.selectOptions || [],
        placeholderOptions: col.placeholderOptions || [],
        onSelectChange: (value: string) => onSelectChange(value, record, col.dataIndex as string),
      }),
    };
  });

  const actionColumn = {
    title: "Actions",
    dataIndex: "actions",
    render: (_: any, record: T) => {
      //const isLastRow = index === dataSource.length - 1;

      return (
        <AntdSpace>
          <AntdButton icon={<DeleteOutlined />} onClick={() => handleDelete((record as any)[rowKey])} />
        </AntdSpace>
      );
    },
  };

  const finalColumns = showActions ? [...mergedColumns, actionColumn] : mergedColumns;

  return (
    <>
      <CustomTable<T>
        rowSelection={
          enableRowSelection
            ? {
                type: selectionType,
                ...rowSelection,
              }
            : undefined
        }
        className={`rs-org-table-with-footer class-details-table ${className}`}
        components={components}
        dataSource={dataSource}
        columns={finalColumns as any}
        // rowKey={rowKey}
        {...otherProps}
        isPagination={false}
        footer={
          showAddItem
            ? () => (
                <>
                  <AntdButton onClick={handleAdd} className="table-footer-btn px-0.25 py-0 mr-0.5 text-light">
                    <PlusOutlined />
                  </AntdButton>
                  <AntdTypography.Text className="fs-3 table-footer-btn-text">Add Item</AntdTypography.Text>
                </>
              )
            : undefined
        }
      />
    </>
  );
};
