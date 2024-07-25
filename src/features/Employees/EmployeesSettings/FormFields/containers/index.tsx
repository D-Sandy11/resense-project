import React, { useEffect, useState } from "react";

import FormFieldComponent from "@/features/Employees/EmployeesSettings/FormFields/components/index";

import { AntdForm } from "@/core/AntdWrappers";
import TextWithAsteriskMark from "@/shared/TextWithAsteriskMark";
import { useAppDispatch } from "@/redux/reduxHooks";
import {
  useFetchFormFieldDetailsQuery,
  useUpdateFormFieldMutation,
} from "@/features/Employees/EmployeesSettings/FormFields/api";
import employeeApi from "@/features/Employees/EmployeesRecords/api";

import { getColumns } from "@/features/Employees/EmployeesSettings/FormFields/utils";

import {
  FILTERABLE,
  INCLUDED,
  NO,
  REQUIRED,
  SELECT,
  SORTABLE,
  TEXT,
  YES,
} from "@/features/Employees/EmployeesSettings/FormFields/conatants";
import {
  IChangedValues,
  IEmployeeFormFieldAttributes,
  ITableData,
} from "@/features/Employees/EmployeesSettings/FormFields/formfields";
import { TablePaginationConfig } from "antd/es/table/InternalTable";
import { FilterValue } from "antd/es/table/interface";

const FormFields: React.FC = () => {
  const dispatch = useAppDispatch();
  const [form] = AntdForm.useForm();
  const { data: apiData, error } = useFetchFormFieldDetailsQuery();

  const [data, setData] = useState<IEmployeeFormFieldAttributes[]>([]);
  const [editingKey, setEditingKey] = useState<string>("");

  const [updateFormField] = useUpdateFormFieldMutation();

  const [filteredData, setFilteredData] = useState<IEmployeeFormFieldAttributes[]>([]);
  const [searchText, setSearchText] = useState("");

  const [pageSize, setPageSize] = useState<number>(10);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const [filteredDataSource, setFilteredDataSource] = useState<ITableData[]>([]);

  const handleSearchChange = (value: string) => {
    setSearchText(value);
    const filtered = data.filter((item) => {
      return (
        item.label.toLowerCase().includes(value.toLowerCase()) ||
        item.filterable.toString().includes(value.toLowerCase()) ||
        item.required.toLowerCase().includes(value.toLowerCase()) ||
        item.sortable.toLowerCase().includes(value.toLowerCase()) ||
        item.included_in_create_emp_form.toLowerCase().includes(value.toLowerCase())
      );
    });
    setFilteredData(filtered);
  };

  useEffect(() => {
    if (apiData && apiData.success) {
      const fetchedData = apiData.data.map((item) => ({
        key: item.id,
        uid: item.attributes.uid,
        label: item.attributes.label,
        can_edit_label: item.attributes.can_edit_label,
        can_edit_filterable: item.attributes.can_edit_filterable,
        can_edit_sortable: item.attributes.can_edit_sortable,
        can_edit_required: item.attributes.can_edit_required,
        can_edit_included_in_create_emp_form: item.attributes.can_edit_included_in_create_emp_form,
        filterable: item.attributes.is_filterable ? YES : NO,
        sortable: item.attributes.is_sortable ? YES : NO,
        required: item.attributes.is_required ? YES : NO,
        included_in_create_emp_form: item.attributes.included_in_create_emp_form ? YES : NO,
      }));
      setData(fetchedData);
      setFilteredData(fetchedData);
      setFilteredDataSource(fetchedData);
    }
  }, [apiData, error]);

  const isEditing = (record: ITableData) => record.key === editingKey;

  const handleEdit = (record: Partial<IEmployeeFormFieldAttributes> & { key: React.Key }) => {
    form.setFieldsValue({
      label: record.label,
      filterable: record.filterable,
      sortable: record.sortable,
      required: record.required,
      included_in_create_emp_form: record.included_in_create_emp_form,
    });
    setEditingKey(record.key as string);
  };

  const handleCancel = () => {
    setEditingKey("");
  };

  const handleValuesChange = (changedValues: IChangedValues) => {
    if (changedValues.required === YES) {
      form.setFieldsValue({ included_in_create_emp_form: YES });
    }
    if (changedValues.included_in_create_emp_form === NO) {
      form.setFieldsValue({ required: NO });
    }
  };

  const handleSave = async (key: React.Key) => {
    const row = (await form.validateFields()) as IEmployeeFormFieldAttributes;

    if (row.required === YES) {
      row.included_in_create_emp_form = YES;
    }
    if (row.included_in_create_emp_form === NO) {
      row.required = NO;
    }

    const newData = [...data];
    const index = newData.findIndex((item) => key === item.key);
    if (index > -1) {
      const item = newData[index];
      newData.splice(index, 1, {
        ...item,
        ...row,
      });

      setData(newData);
      setFilteredDataSource(newData);
      setSearchText("");
      setEditingKey("");

      await updateFormField({
        uid: item.uid,
        data: {
          label: row.label,
          is_filterable: row.filterable === YES,
          is_sortable: row.sortable === YES,
          is_required: row.required === YES,
          included_in_create_emp_form: row.included_in_create_emp_form === YES,
        },
      });

      dispatch(employeeApi.util.invalidateTags(["employeeList"]));
    } else {
      newData.push(row);
      setData(newData);
      setFilteredDataSource(newData);
      setSearchText("");
      setEditingKey("");
    }
  };

  const isEditableKey = (key: string): key is keyof IEmployeeFormFieldAttributes => {
    return key.startsWith("can_edit_");
  };

  const formFieldColumns = getColumns(isEditing, handleEdit, handleSave, handleCancel);

  const mergedColumns = formFieldColumns.map((col) => {
    if (!col.editable) {
      return col;
    }

    return {
      ...col,
      onCell: (record: IEmployeeFormFieldAttributes) => {
        const editableKey = `can_edit_${col.dataIndex}`;

        return {
          record,
          inputType: [FILTERABLE, SORTABLE, REQUIRED, INCLUDED].includes(col.dataIndex) ? SELECT : TEXT,
          dataIndex: col.dataIndex,
          title: col.title,
          editing: isEditing(record),
          editable: isEditableKey(editableKey) ? record[editableKey] : false,
        };
      },
      render: (text: string, record: IEmployeeFormFieldAttributes) => {
        const editableKey = `can_edit_${col.dataIndex}`;

        if (isEditableKey(editableKey) && !record[editableKey]) {
          return <TextWithAsteriskMark value={text} />;
        }

        return text;
      },
    };
  });

  // Effect to update the filtered data source when search text or data changes
  useEffect(() => {
    setFilteredDataSource(searchText ? filteredData : data);
  }, [searchText, filteredData, data]);

  // Handler to update the filtered data source based on table pagination and column filters
  const handleTableChange = (
    _pagination: TablePaginationConfig | undefined, // Pagination configuration
    filters: Record<string, FilterValue | null>, // Column filters applied to the table
  ) => {
    let currentData = searchText ? filteredData : data; // Determine the current data source based on search text

    // Check if filters exist and are not empty
    if (filters && Object.keys(filters).length > 0) {
      // Iterate over each filter key
      (Object.keys(filters) as (keyof IEmployeeFormFieldAttributes)[]).forEach((key) => {
        if (filters[key] !== null) {
          // Filter the current data based on the filter values for each key
          currentData = currentData.filter((item) => filters[key]?.includes(item[key] as string | number));
        }
      });
    }

    setFilteredDataSource(currentData); // Update the filtered data source with the filtered results
  };

  const currentPageData = searchText ? filteredData : data;
  const start = (currentPage - 1) * pageSize;
  const end = currentPage * pageSize;
  const paginatedData = currentPageData.slice(start, end);

  return (
    <FormFieldComponent
      columns={mergedColumns}
      form={form}
      cancel={handleCancel}
      count={apiData?.form_field}
      onSearch={handleSearchChange}
      onValuesChange={handleValuesChange}
      pageSize={pageSize}
      setPageSize={setPageSize}
      setCurrentPage={setCurrentPage}
      paginatedData={paginatedData}
      filteredDataSource={filteredDataSource}
      handleTableChange={handleTableChange}
      searchText={searchText}
    />
  );
};

export default FormFields;
