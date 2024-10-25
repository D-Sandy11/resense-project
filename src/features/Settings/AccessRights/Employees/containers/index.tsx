/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";

import EmployeesComponent from "@/features/Settings/AccessRights/Employees/components/index";

import {
  useFetchEmployeeDropdownListQuery,
  useFetchEmployeeListQuery,
  useGetMultipleEmployeesListQuery,
  useUpdateMultipleAccessRightsMutation,
} from "@/features/Settings/AccessRights/Employees/api";
import { skipToken } from "@reduxjs/toolkit/query";

import { employeesColumns, filterData } from "@/features/Settings/AccessRights/Employees/utils";
import { IDropdownValues } from "@/features/Employees/EmployeesRecords/employeeRecord";
import { IFilterValues } from "@/features/Settings/AccessRights/Employees/employee";
import {
  useGetAccessRightsQuery,
  useUpdateAccessRightsMutation,
  useDefaultAccessRightsQuery,
} from "@/shared/AccessRightsTable/api";
import {
  AccessRight,
  formatAccessRightsToApiData,
  transformAccessRightsData,
} from "@/shared/AccessRightsTable/FormatAccessRights";
import { useSystemConstantsData } from "@/shared/SystemConstant/systemConstantsData";

const Employees: React.FC = () => {
  // Search Filter
  const [searchValue, setSearchValue] = useState<string>("");
  const handleOnSearch = (value: string) => {
    setSearchValue(value);
  };

  // Pagination States
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);

  // state to manage the selected rows
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  // state to manage the filter values
  const [filterValues, setFilterValues] = useState<IFilterValues[]>([]);
  const [filterString, setFilterString] = useState<string>("");

  // state to manage the employees uids
  const [employeesUids, setEmployeesUids] = useState<string>("");

  // Create new access right employee modal state and toggle function
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  // Query to fetch Employees list
  const { data: employeesList, isLoading } = useFetchEmployeeListQuery({
    searchValue,
    currentPage,
    pageSize,
    filterString,
  });

  const systemConstantsData = useSystemConstantsData();

  //Query to fetch dropdown list
  const { data: employeeDropdownList } = useFetchEmployeeDropdownListQuery();

  // Query to fetch multiple employees List
  const { data: multipleEmployeesList } = useGetMultipleEmployeesListQuery(isModalOpen ? { employeesUids } : skipToken);

  // function to handle the filtered columns for the table
  const filteredColumns = employeesColumns(systemConstantsData).map((col) => {
    const filterInfo: { key: string; title: string; items?: string } | undefined = filterData().find(
      (filter) => filter.key === col.key,
    );
    return {
      ...col,
      filters:
        filterInfo?.items &&
        employeeDropdownList?.data?.[filterInfo?.items]?.map((item: IDropdownValues) => ({
          text: item.label,
          value: item.value,
        })),
    };
  });

  // function to handle the selected rows
  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys);
  };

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

  const handleTableChange = (pagination: { current: number; pageSize: number }, filters: Record<string, string[]>) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);

    // Iterate over all filter entries and call handleOnApply for each valid filter
    Object.entries(filters).forEach(([key, value]) => {
      handleOnApply(value, key);
    });
  };

  useEffect(() => {
    const filterString = filterValues?.reduce((acc, { column, value }) => {
      const columnFilters = value?.map((val) => `filter[${column}][]=${val}`).join("&");
      return acc ? `${acc}&${columnFilters}` : columnFilters;
    }, "");

    const employeeUids = selectedRowKeys?.map((uid) => `employee_uids[]=${uid}`).join("&");

    setFilterString(filterString);
    setEmployeesUids(employeeUids);
  }, [filterValues, selectedRowKeys]);

  const handleOnCancel = () => {
    setIsModalOpen(false);
  };

  const handleOnAssignAccessEmployee = () => {
    setIsModalOpen(true);
  };

  // --------------------------------------------------------------------------

  // update access rights

  const [accessRightsData, setAccessRightsData] = useState<AccessRight[]>([]);

  const getAccessRightsData = (data: any) => {
    setAccessRightsData(data);
  };

  const [updateAccessRights] = useUpdateAccessRightsMutation();
  const [updateMultipleAccessRights] = useUpdateMultipleAccessRightsMutation();

  const updateEmployeeAccessRights = async () => {
    let accessRightsApiData;
    let response;
    if (selectedRowKeys.length === 1) {
      accessRightsApiData = formatAccessRightsToApiData(accessRightsData, selectedRowKeys[0]?.toString(), "Employee");
      response = await updateAccessRights(accessRightsApiData);
    } else {
      accessRightsApiData = formatAccessRightsToApiData(
        accessRightsData,
        undefined,
        undefined,
        selectedRowKeys.map((key) => key.toString()),
      );
      response = await updateMultipleAccessRights(accessRightsApiData);
    }

    if (response?.data?.success) {
      setIsModalOpen(false);
    }
  };

  const [formattedAccessRights, setFormattedAccessRights] = useState<any>();

  const { data: employeeAccessRights } = useGetAccessRightsQuery(
    isModalOpen && selectedRowKeys.length === 1
      ? { resourceable_id: selectedRowKeys[0], resourceable_type: "Employee" }
      : skipToken,
  );

  // --------------------------------------------------------------------------

  // get default empty access rights for multiple employees

  const { data: defaultEmptyAccessRightsData } = useDefaultAccessRightsQuery(
    isModalOpen && selectedRowKeys.length > 1 ? {} : skipToken,
  );

  useEffect(() => {
    if (employeeAccessRights?.data && selectedRowKeys.length === 1) {
      setFormattedAccessRights(transformAccessRightsData(employeeAccessRights.data));
    }
    if (defaultEmptyAccessRightsData?.data && selectedRowKeys.length > 1) {
      setFormattedAccessRights(transformAccessRightsData(defaultEmptyAccessRightsData?.data));
    }
  }, [employeeAccessRights, defaultEmptyAccessRightsData]);

  return (
    <EmployeesComponent
      employeeCount={employeesList?.count}
      employeesList={employeesList?.data || []}
      handleOnSearch={handleOnSearch}
      handleTableChange={handleTableChange}
      pageSize={pageSize}
      isLoading={isLoading}
      selectedRowKeys={selectedRowKeys}
      onSelectChange={onSelectChange}
      filteredColumns={filteredColumns}
      isModalOpen={isModalOpen}
      handleOnSubmit={updateEmployeeAccessRights}
      handleOnCancel={handleOnCancel}
      multipleEmployeesList={multipleEmployeesList}
      handleOnAssignAccessEmployee={handleOnAssignAccessEmployee}
      getAccessRightsData={getAccessRightsData}
      toggleModal={toggleModal}
      accessRightsData={formattedAccessRights}
    />
  );
};

export default Employees;
