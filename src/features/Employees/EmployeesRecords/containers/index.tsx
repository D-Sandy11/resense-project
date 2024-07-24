import React, { useEffect, useState } from "react";

import EmployeeComponent from "@/features/Employees/EmployeesRecords/components/index";

import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import { AntdForm, AntdFormProps } from "@/core/AntdWrappers";
import {
  useFetchEmployeeListQuery,
  useFetchEmployeeDropdownListQuery,
  useCreateEmployeeMutation,
} from "@/features/Employees/EmployeesRecords/api";

import { columns, filterData, initialValues } from "@/features/Employees/EmployeesRecords/utils";

import {
  IDropdownValues,
  IEmployeeColumns,
  IEmployeeFormFields,
  IEmployeeMutationResponse,
  IFilterValues,
} from "@/features/Employees/EmployeesRecords/employeeRecord";
import {
  ASC,
  ASCEND,
  DESC,
  EDUCATIONAL_UNIT_UID,
  FREEZE,
  UNIVERSITY_VALUE,
} from "@/features/Employees/EmployeesRecords/constants";

const EmployeeRecords: React.FC = () => {
  // use to fetch the organisation type
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);
  const orgType = attributes.organisation_type;

  //form instance
  const [form] = AntdForm.useForm();

  // state to manage form1 (employee information) Values
  const [employeeInformationValues, setEmployeeInformationValues] = useState<IEmployeeFormFields>(initialValues);

  // Search Filter
  const [searchValue, setSearchValue] = useState<string>("");
  const handleOnSearch = (value: string) => {
    setSearchValue(value);
  };

  // Pagination States
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(2);

  // Create new employee modal state and toggle function
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  // State to manage Step
  const [isStep1, setIsStep1] = useState(true);
  const handleSelectedStep = () => setIsStep1(!isStep1);

  // const set columns based on organisation type
  const tableColumns: IEmployeeColumns[] = columns(orgType);

  // state to manage the selected rows
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  // state to manage the checked list for column selector
  const [checkedList, setCheckedList] = useState<string[]>(
    tableColumns.filter((col) => col.checked).map((item) => item.key!),
  );
  // state to manage the filter values
  const [filterValues, setFilterValues] = useState<IFilterValues[]>([]);
  const [filterString, setFilterString] = useState<string>("");

  // state to manage the sort orders
  const [sortOrders, setSortOrders] = useState<{ column: string; order: string }>();
  const [sortString, setSortString] = useState<string>("");

  // Query to fetch Employees list
  const { data: employeesList, isLoading } = useFetchEmployeeListQuery({
    searchValue,
    currentPage,
    pageSize,
    filterString,
    sortString,
  });
  //Query to fetch dropdown list
  const { data: employeeDropdownList } = useFetchEmployeeDropdownListQuery();

  // Mutation to create new employee
  const [createEmployeeMutation] = useCreateEmployeeMutation();

  // set employee number
  form.setFieldsValue({
    employee_number: employeeDropdownList?.data?.employee_number_logic?.employee_number,
  });

  // function to handle when filter is applied
  const handleOnApply = (keys: string[], column: string) => {
    setFilterValues((prev) => {
      // Check if the column already exists in the filterValues
      const existingColumnIndex = prev.findIndex((item) => item.column === column);
      if (!keys) {
        // Remove the filter for the column if keys is empty
        if (existingColumnIndex >= 0) {
          const updatedFilterValues = [...prev];
          updatedFilterValues.splice(existingColumnIndex, 1);
          return updatedFilterValues;
        }
        return prev; // No change needed if the column is not found
      } else {
        // Add or update the filter for the column
        const newFilterValue: IFilterValues = { column: column, value: keys };
        if (existingColumnIndex >= 0) {
          // Update the existing column's value
          const updatedFilterValues = [...prev];
          updatedFilterValues[existingColumnIndex] = newFilterValue;
          return updatedFilterValues;
        } else {
          // Add new column filter
          return [...prev, newFilterValue];
        }
      }
    });
  };

  const handleTableChange = (
    pagination: { current: number; pageSize: number },
    filters: Record<string, string[]>,
    sorter: { field: string[]; order: string },
  ) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);

    // Iterate over all filter entries and call handleOnApply for each valid filter
    Object.entries(filters).forEach(([key, value]) => {
      handleOnApply(value, key);
    });

    // Handle sorting
    const newSortOrders = {
      column: sorter.field[1],
      order: sorter.order === ASCEND ? ASC : DESC,
    };
    setSortOrders(newSortOrders);
  };

  // function to handle the selected rows
  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys);
  };

  // function to handle the filtered columns for the table
  const filteredColumns = tableColumns
    .map((col) => {
      const filterInfo: { key: string; title: string; items?: string } | undefined = filterData().find(
        (filter) => filter.key === col.key,
      );
      const formFieldConfig = employeesList?.employee_form_fields?.[col.key];
      if (formFieldConfig?.is_include || col?.key == EDUCATIONAL_UNIT_UID) {
        return {
          ...col,
          filters:
            (formFieldConfig?.is_filter || col?.key == EDUCATIONAL_UNIT_UID) &&
            filterInfo?.items &&
            employeeDropdownList?.data?.[filterInfo?.items]?.map((item: IDropdownValues) => ({
              text: item.label,
              value: item.value,
            })),
          sorter: formFieldConfig?.is_sortable,
        };
      }
      return col;
    })
    .filter((col) => col.visibility === FREEZE || checkedList.includes(col.key));

  useEffect(() => {
    const filterString = filterValues?.reduce((acc, { column, value }) => {
      const columnFilters = value?.map((val) => `filter[${column}][]=${val}`).join("&");
      return acc ? `${acc}&${columnFilters}` : columnFilters;
    }, "");

    const sortString = sortOrders ? `${sortOrders?.column}:${sortOrders?.order}` : "";
    setSortString(`sort_by=${sortString}`);

    setFilterString(filterString);
  }, [filterValues, sortOrders, filteredColumns]);

  // filter columns which are not present in the table
  const tableColumnKeys = filteredColumns.map((col) => col.key);
  const availableFilterColumns = filterData().filter((data) => {
    const formFieldConfig = employeesList?.employee_form_fields?.[data.key];
    return (
      !tableColumnKeys.includes(data.key) &&
      ((formFieldConfig?.is_include && formFieldConfig?.is_filter) || data?.key == EDUCATIONAL_UNIT_UID)
    );
  });

  const handleOnSubmitForm1: AntdFormProps<IEmployeeFormFields>["onFinish"] = async (values) => {
    form.validateFields();
    handleSelectedStep();
    setEmployeeInformationValues(values);
  };

  //On click of create new Employee button
  const handleOnSubmitForm2: AntdFormProps<IEmployeeFormFields>["onFinish"] = async (values) => {
    form.validateFields();

    const response: IEmployeeMutationResponse = await createEmployeeMutation({
      employee: {
        first_name: employeeInformationValues.first_name,
        middle_name: employeeInformationValues.middle_name,
        last_name: employeeInformationValues.last_name,
        display_name: employeeInformationValues.display_name,
        mother_name: employeeInformationValues.mother_name,
        personal_email: employeeInformationValues.personal_email,
        mobile: employeeInformationValues.mobile_no,
        alternate_mobile: employeeInformationValues.alternative_mobile_no,
        official_email: employeeInformationValues.official_email,
        gender_uid: employeeInformationValues.gender_uid,
        edu_unit_uid: values.edu_unit_uid == UNIVERSITY_VALUE ? "" : values.edu_unit_uid,
        department_uid: values.department_uid,
        designation_uid: values.designation_uid,
        additional_designation_uid: values.additional_designation_uid,
        employee_number: values.employee_number,
        joining_date: values.joining_date,
        appointment_date: values.appointment_date,
        employment_status: values.employment_status,
        appointment_subtype: values.appointment_sub_type,
        employee_type: values.employee_type,
        appointment_type_uid: values.appointment_type_uid,
        emp_display_name_format: employeeInformationValues.display_name,
      },
    });
    const { data } = response;
    if (data?.success) {
      toggleModal();
      setIsStep1(true);
      form.resetFields();
    }
  };

  //On click of cancel button
  const handleOnCancel = () => {
    toggleModal();
    setIsStep1(true);
    form.resetFields();
  };

  return (
    <EmployeeComponent
      orgType={attributes.organisation_type}
      isModalOpen={isModalOpen}
      handleCreateClick={toggleModal}
      handleOnCancel={handleOnCancel}
      isStep1={isStep1}
      employeesList={employeesList?.data || []}
      employeeCount={employeesList?.count}
      employeesFormFields={employeesList?.employee_form_fields}
      isLoading={isLoading}
      employeeDropdownList={employeeDropdownList?.data}
      handleOnSubmitForm2={handleOnSubmitForm2}
      handleOnSubmitForm1={handleOnSubmitForm1}
      handleOnSearch={handleOnSearch}
      handleSelectedStep={handleSelectedStep}
      handleOnApply={handleOnApply}
      handleTableChange={handleTableChange}
      checkedList={checkedList}
      setCheckedList={setCheckedList}
      selectedRowKeys={selectedRowKeys}
      onSelectChange={onSelectChange}
      filteredColumns={filteredColumns}
      tableColumns={tableColumns}
      availableFilterColumns={availableFilterColumns}
      setCurrentPage={setCurrentPage}
      pageSize={pageSize}
      setPageSize={setPageSize}
      form={form}
    />
  );
};

export default EmployeeRecords;
