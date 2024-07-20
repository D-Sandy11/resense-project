import React, { useState } from "react";

import { IFilterValues } from "@/features/Employees/EmployeesRecords/employeeRecord";
import { ASC, ASCEND, DESC } from "@/features/Employees/EmployeesRecords/constants";
import EmployeeLoginsComponent from "../components";
import { employeeLoginsColumns, employeeLoginsData } from "../utils";

const EmployeeLogins: React.FC = () => {
  // Search Filter
  const [searchValue, setSearchValue] = useState<string>("");
  const handleOnSearch = (value: string) => {
    setSearchValue(value);
  };

  // Pagination States
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(2);

  // state to manage the selected rows
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  // state to manage the filter values
  const [filterValues, setFilterValues] = useState<IFilterValues[]>([]);
  const [filterString, setFilterString] = useState<string>("");

  //   // state to manage the sort orders
  const [sortOrders, setSortOrders] = useState<{ column: string; order: string }>();
  const [sortString, setSortString] = useState<string>("");

  //   // Query to fetch Employees list
  //   const { data: employeesList, isLoading } = useFetchEmployeeListQuery({
  //     searchValue,
  //     currentPage,
  //     pageSize,
  //     filterString,
  //     sortString,
  //   });

  //Query to fetch dropdown list
  //   const { data: employeeDropdownList } = useFetchEmployeeDropdownListQuery();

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
    // }
  };

  // function to handle the selected rows
  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys);
  };

  return (
    <EmployeeLoginsComponent
      employeesList={employeeLoginsData}
      employeeCount={{}}
      isLoading={false}
      handleOnSearch={handleOnSearch}
      handleTableChange={handleTableChange}
      selectedRowKeys={selectedRowKeys}
      onSelectChange={onSelectChange}
      filteredColumns={employeeLoginsColumns()}
      setCurrentPage={setCurrentPage}
      pageSize={pageSize}
      setPageSize={setPageSize}
    />
  );
};

export default EmployeeLogins;
