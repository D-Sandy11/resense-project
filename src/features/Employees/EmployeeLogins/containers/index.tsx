import React, { useEffect, useState } from "react";

import { IEmployeeApiResponseData, IFilterValues } from "@/features/Employees/EmployeesRecords/employeeRecord";

import { ASC, ASCEND, DESC, EDUCATIONAL_UNIT_UID, FREEZE } from "@/features/Employees/EmployeesRecords/constants";
import { UNIVERSITY } from "@/features/Settings/constants";

import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

import EmployeeLoginsComponent from "@/features/Employees/EmployeeLogins/components/index";
import {
  useFetchEmployeeListQuery,
  useFetchEmployeeDropdownListQuery,
} from "@/features/Employees/EmployeesRecords/api";

import { ACTIVE, employeeLoginsColumns, filterData, REGISTERED } from "../utils";
import { IDropdownValues, IEmployeeLoginColumns } from "../EmployeeLogins";
import { useSendInvitationsMutation } from "../api";

const EmployeeLogins: React.FC = () => {
  // use to fetch the organisation type
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);
  const orgType = attributes.organisation_type;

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
  const [isButtonEnabled, setIsButtonEnabled] = useState<boolean>(false);

  // const set columns based on organisation type
  const tableColumns: IEmployeeLoginColumns[] = employeeLoginsColumns(orgType);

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

  // Mutation hook for sending invitations
  const [sendInvitations] = useSendInvitationsMutation();

  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys);

    // Filter the selected rows based on new criteria
    const selectedRows = employeesList?.data.filter((row: IEmployeeApiResponseData) => {
      return newSelectedRowKeys.includes(row.attributes.user_org_uid);
    });

    // New criteria: Exclude rows with login_status as active/registered and employment_status as active
    const allEligible =
      selectedRows?.length !== 0 &&
      selectedRows?.every((row: IEmployeeApiResponseData) => {
        const { login_status, employment_status } = row.attributes;
        return ![ACTIVE, REGISTERED].includes(login_status) && employment_status === ACTIVE;
      });
    setIsButtonEnabled(allEligible ?? false);
  };

  // function to handle send invitation click
  const handleSendInvitationClick = () => {
    const employee_user_org_uids = selectedRowKeys as string[];

    sendInvitations({
      employee: {
        employee_user_org_uids,
      },
    });
  };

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

  // function to handle the filtered columns for the table
  const filteredColumns = tableColumns
    .map((col) => {
      const filterInfo: { key: string; title: string; items?: string } | undefined = filterData().find(
        (filter) => filter.key === col.key,
      );
      // console.log(filterInfo, " this is finfo");
      if (filterInfo || col?.key == EDUCATIONAL_UNIT_UID) {
        return {
          ...col,
          filters:
            filterInfo?.items &&
            employeeDropdownList?.data?.[filterInfo?.items]?.map((item: IDropdownValues) => ({
              text: item.label,
              value: item.value,
            })),
        };
      }
      return col;
    })
    .filter((col) => col.visibility === FREEZE || checkedList.includes(col.key));
  console.log("filterData:", filterData());
  console.log("this is filter cll", filteredColumns);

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
      ((formFieldConfig?.is_include && formFieldConfig?.is_filter) ||
        (orgType === UNIVERSITY && data?.key == EDUCATIONAL_UNIT_UID))
    );
  });

  return (
    <EmployeeLoginsComponent
      employeesList={employeesList}
      employeeCount={employeesList?.count}
      isLoading={isLoading}
      handleOnSearch={handleOnSearch}
      handleTableChange={handleTableChange}
      selectedRowKeys={selectedRowKeys}
      onSelectChange={onSelectChange}
      isButtonEnabled={isButtonEnabled}
      handleSendInvitationClick={handleSendInvitationClick}
      filteredColumns={filteredColumns}
      tableColumns={tableColumns}
      availableFilterColumns={availableFilterColumns}
      handleOnApply={handleOnApply}
      checkedList={checkedList}
      setCheckedList={setCheckedList}
      setCurrentPage={setCurrentPage}
      pageSize={pageSize}
      setPageSize={setPageSize}
    />
  );
};

export default EmployeeLogins;
