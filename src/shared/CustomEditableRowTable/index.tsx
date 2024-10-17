/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import type { ColumnType } from "antd/es/table";
import { AntdButton, AntdSpace, AntdTypography } from "@/core/AntdWrappers";
import { PlusOutlined } from "@/core/AntdIconsWrappers";
import { EditableRow, EditableCell } from "@/features/Settings/Programs/Shared/EditableRowsCells";
import { CustomTable } from "@/shared/CustomTable";
import { DELETE } from "@/assets/all-svg";
import HTMLReactParser from "html-react-parser/lib/index";
import CustomAsteriskMark from "../CustomAsteriskMark";

interface EditableColumnType<T> extends ColumnType<T> {
  editable?: boolean;
  inputType?: string;
  selectOptions?: Array<{ label: string; value: any }>;
  placeholderOptions?: Array<{ label: string; value: any }>;
  validationRules?: { required: boolean; message: string }[];
}

interface CustomEditableRowTableProps<T> {
  initialDataSource: T[];
  dataSource: T[];
  columns: EditableColumnType<T>[];
  handleSave: (row: T) => void;
  rowKey?: string;
  className?: string;
  showActions?: boolean;
  handleDelete?: (row: T) => void;
  enableRowSelection?: boolean;
  showAddItem?: boolean;
  isViewMode?: boolean;
}

export const CustomEditableRowTable = <T extends object>({
  initialDataSource,
  dataSource,
  columns,
  handleSave,
  rowKey = "key",
  className = "",
  handleDelete,
  showActions = true,
  enableRowSelection = true,
  showAddItem = true,
  isViewMode = false,
  ...otherProps
}: CustomEditableRowTableProps<T>) => {
  const [data, setData] = useState<T[]>(initialDataSource);

  const [selectedRowKey, setSelectedRowKey] = useState<React.Key | null>(null);

  useEffect(() => {
    setData(dataSource);
    const defaultRow = dataSource?.find((item: any) => item.is_default === true);

    if (defaultRow) {
      setSelectedRowKey((defaultRow as any)[rowKey]);
    } else {
      setSelectedRowKey(null);
    }
  }, [dataSource, rowKey]);

  const handleAdd = () => {
    const maxKey = data?.length > 0 ? Math.max(...data.map((item: any) => (item as any)[rowKey])) : 0;
    const newRow: any = {
      [rowKey]: isNaN(maxKey) ? 1 : maxKey + 1,
    };
    setData([...data, newRow]);
  };

  const handleAddBatchwiseInfo = (updatedRow: any) => {
    const maxKey = data?.length > 0 ? Math.max(...data.map((item: any) => (item as any)[rowKey])) : 0;

    const incrementYearRange = (yearRange: string) => {
      const [startYear, endYear] = yearRange.split("-").map(Number);
      const newStartYear = startYear + 1;
      const newEndYear = (endYear < 99 ? endYear : endYear % 100) + 1; // Handle `99` rollover
      return `${newStartYear}-${newEndYear.toString().padStart(2, "0")}`;
    };

    // Increment applicable_till value
    const newApplicableFrom = updatedRow?.applicable_till ? incrementYearRange(updatedRow.applicable_till) : null;

    const newRow: any = {
      [rowKey]: isNaN(maxKey) ? 1 : maxKey + 1,
      applicable_from: newApplicableFrom,
    };
    setData([...data, newRow]);
  };

  const onSelectChange = (value: string, record: T, dataIndex: string) => {
    const updatedRow = { ...record, [dataIndex]: value };
    handleSave(updatedRow);

    const currentYear = new Date().getFullYear();
    const currentAcademicYear = `${currentYear}-${String(currentYear + 1).slice(-2)}`;

    if (dataIndex === "applicable_till" && value === currentAcademicYear) {
      const rowIndex = data.findIndex((item) => (item as any)[rowKey] === (record as any)[rowKey]);
      const rowsToRemoveOrMark = data.slice(rowIndex + 1); // Get all rows after the updated row

      const updatedDataSource = data.slice(0, rowIndex + 1); // Retain rows up to the updated row
      setData(updatedDataSource);

      // Call handleDelete for each row that needs to be deleted or marked
      rowsToRemoveOrMark.forEach((row) => {
        if (handleDelete) {
          handleDelete(row); // Pass the relevant field name
        }
      });
    }

    if (value !== currentAcademicYear && dataIndex === "applicable_till") {
      handleAddBatchwiseInfo(updatedRow);
    }
  };

  const handleRowDelete = (record: T) => {
    const updatedData = data.filter((item) => (item as any)[rowKey] !== (record as any)[rowKey]);
    setData(updatedData);
    if (handleDelete) {
      handleDelete(record);
    }
  };

  const handleRowSelection = (record: T) => {
    const updatedData = data.map((item) => ({
      ...item,
      is_default: (item as any)[rowKey] === (record as any)[rowKey],
    }));

    setData(updatedData);
    setSelectedRowKey((record as any)[rowKey]);
    handleSave({ ...record, is_default: true });
  };

  const components = {
    body: {
      row: EditableRow,
      cell: EditableCell,
    },
  };

  const mergedColumns = columns.map((col) => {
    if (!col.editable || isViewMode) {
      return col;
    }

    return {
      ...col,
      onCell: (record: T) => {
        let selectOptions = col.selectOptions || [];

        // Dynamically filter select options for 'applicable_till' based on 'applicable_from'
        if (col.dataIndex === "applicable_till" && (record as any).applicable_from) {
          const applicableFromYear = parseInt((record as any).applicable_from.split("-")[0], 10);
          selectOptions = selectOptions.filter((year) => {
            const yearStart = parseInt(year.value.split("-")[0], 10);
            return yearStart > applicableFromYear; // only years greater than applicable_from
          });
        }

        return {
          record,
          editable: col.editable,
          dataIndex: col.dataIndex,
          title: col.title,
          handleSave,
          inputType: col.inputType || "text",
          selectOptions, // Use dynamically filtered options here
          placeholderOptions: col.placeholderOptions || [],
          onSelectChange: (value: string) => onSelectChange(value, record, col.dataIndex as string),
          validationRules: col.validationRules || [],
        };
      },
    };
  });

  const actionColumn = {
    title: "Actions",
    dataIndex: "actions",
    render: (_: any, record: T) => {
      if (isViewMode || (record as any).is_deletable === false || data?.length == 1) return null;

      return (
        <AntdSpace>
          <AntdButton icon={HTMLReactParser(DELETE)} onClick={() => handleRowDelete(record)} />
        </AntdSpace>
      );
    },
  };

  const finalColumns = showActions && !isViewMode ? [...mergedColumns, actionColumn] : mergedColumns;

  return (
    <CustomTable<T>
      rowSelection={
        enableRowSelection && !isViewMode
          ? {
              type: "radio",
              selectedRowKeys: [selectedRowKey],
              columnTitle: <CustomAsteriskMark value="Default" />,
              columnWidth: 90,
              onChange: (selectedRowKeys: any) => {
                const selectedRecord = data.find((item) => (item as any)[rowKey] === selectedRowKeys[0]);
                if (selectedRecord) {
                  handleRowSelection(selectedRecord);
                }
              },
            }
          : undefined
      }
      className={`rs-org-table-with-footer class-details-table ${className}`}
      components={components}
      dataSource={data}
      columns={finalColumns as any}
      {...otherProps}
      isPagination={false}
      footer={
        showAddItem && !isViewMode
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
  );
};
