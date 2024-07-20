/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";

import { AntdButton, AntdCol, AntdFlex, AntdInput, AntdRow, AntdSpace, Typography } from "@/core/AntdWrappers";
import { CaretDownOutlined, ProfileFilled } from "@/core/AntdIconsWrappers";
import { CustomTable } from "@/shared/CustomTable";
import translator from "@/i18n/translator";

const { Title, Text } = Typography;

const { Search } = AntdInput;

const EmployeeLoginsComponent: React.FC<any> = ({
  employeesList,
  employeeCount,
  isLoading,
  handleOnSearch,
  handleTableChange,
  selectedRowKeys,
  onSelectChange,
  filteredColumns,
  setCurrentPage,
  setPageSize,
  pageSize,
}) => {
  return (
    <AntdFlex vertical gap="middle" className="wp100">
      {/* Header Section */}
      <AntdFlex justify="space-between">
        <AntdFlex gap="small">
          <Title level={4}>{translator("employee.employeeRecord.title")}</Title>
        </AntdFlex>
      </AntdFlex>

      {/* Employee Counts Section */}
      <AntdFlex gap="large">
        <Text className="fs-3">
          {translator("employee.employeeRecord.activeStaff")} - {employeeCount?.total_active_employees}
        </Text>
        <Text className="fs-3">
          {translator("employee.employeeRecord.teachingStaff")} - {employeeCount?.active_teaching_staff}
        </Text>
        <Text className="fs-3">
          {translator("employee.employeeRecord.nonTeachingStaff")} - {employeeCount?.active_non_teaching_staff}
        </Text>
      </AntdFlex>

      {/* Search and Actions Section */}
      <AntdRow gutter={50}>
        <AntdCol span={7}>
          <Search
            className="rs-search-box"
            placeholder={"Search by Name or Employee No."}
            onSearch={(value) => handleOnSearch(value)}
          />
        </AntdCol>

        <AntdCol span={4}>
          <AntdButton
            type="link"
            disabled
            onClick={(e) => {
              e.preventDefault();
            }}
          >
            <AntdSpace>
              <ProfileFilled />
              {translator("employee.employeeRecord.downloadReports")} <CaretDownOutlined />
            </AntdSpace>
          </AntdButton>
        </AntdCol>

        <AntdCol span={4}>
          <AntdButton type="link">
            <AntdSpace>{"Send Invitation"}</AntdSpace>
          </AntdButton>
        </AntdCol>
      </AntdRow>

      {/* Employees Table Section */}
      <AntdFlex>
        <CustomTable
          scroll={{ x: true }}
          rowSelection={{ selectedRowKeys, onChange: onSelectChange }}
          isPagination={{
            showQuickJumper: false,
            pageSize: pageSize,
            total: employeeCount?.total_employees,
            showSizeChanger: true,
            onChange: (page, pageSize) => {
              setCurrentPage(page);
              setPageSize(pageSize);
            },
          }}
          dataSource={employeesList.map((item: any) => ({ ...item, key: item.id }))}
          columns={filteredColumns}
          isLoading={isLoading}
          onChange={handleTableChange}
        />
      </AntdFlex>
    </AntdFlex>
  );
};

export default EmployeeLoginsComponent;
