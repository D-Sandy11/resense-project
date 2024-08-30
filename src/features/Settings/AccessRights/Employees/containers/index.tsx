import { AntdButton, AntdFlex, AntdTypography } from "@/core/AntdWrappers";
import React, { useState } from "react";
import { useFetchEmployeeListQuery } from "../api";
import EmployeesComponent from "../components";
const { Text } = AntdTypography;

const Employees: React.FC = () => {
  // Search Filter
  const [searchValue, setSearchValue] = useState<string>("");
  const handleOnSearch = (value: string) => {
    setSearchValue(value);
  };

  // Pagination States
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);

  // Query to fetch Employees list
  const { data: employeesList, isLoading } = useFetchEmployeeListQuery({
    searchValue,
    currentPage,
    pageSize,
  });

  console.log("employeesList----------------------", employeesList?.data);

  // console.log("data", data);
  return (
    <EmployeesComponent
      employeeCount={employeesList?.count}
      employeesList={employeesList?.data || []}
      // employeeCount={employeesList?.count}
      // handleTableChange={handleTableChange}
      // columns={columns}
      handleOnSearch={handleOnSearch}
    />
  );
};

export default Employees;
