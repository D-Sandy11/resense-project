/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";

import { IEmployeeApiResponseData } from "@/features/Employees/EmployeesRecords/employeeRecord";
import { filterData } from "@/features/Employees/EmployeeLogins/utils";

import {
  AntdButton,
  AntdCard,
  AntdCol,
  AntdDivider,
  AntdFlex,
  AntdInput,
  AntdRow,
  AntdSpace,
  Typography,
} from "@/core/AntdWrappers";
import { CaretDownOutlined, ProfileFilled } from "@/core/AntdIconsWrappers";
import CustomFilterSelector from "@/shared/CustomFilterSelector";
import { CustomTable } from "@/shared/CustomTable";
import translator from "@/i18n/translator";

const { Title, Text } = Typography;

const { Search } = AntdInput;

const EmployeeLoginsComponent: React.FC<any> = ({
  availableFilterColumns,
  employeesList,
  employeeCount,
  isLoading,
  handleOnSearch,
  handleTableChange,
  handleOnApply,
  handleSendInvitationClick,
  isButtonEnabled,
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
          <Title level={4}>{translator("employee.employeeLogin.title")}</Title>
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

      {/* Filters Section */}
      {availableFilterColumns.length > 0 && (
        <AntdCard style={{ padding: "1px" }}>
          <AntdRow gutter={16}>
            {availableFilterColumns.map((data: { key: string; title: string; items: string }, index: number) => {
              return (
                <AntdRow key={index}>
                  <AntdCol>
                    <CustomFilterSelector
                      column={data.key}
                      title={data?.title}
                      items={employeesList?.[data.items]}
                      onApply={handleOnApply}
                    />
                  </AntdCol>
                  {index < filterData.length - 1 && (
                    <AntdCol>
                      <AntdDivider type="vertical" style={{ height: "100%" }} />
                    </AntdCol>
                  )}
                </AntdRow>
              );
            })}
          </AntdRow>
        </AntdCard>
      )}

      {/* Search and Actions Section */}
      <AntdRow gutter={50}>
        <AntdCol span={7}>
          <Search
            className="rs-search-box  rs-search-box-clear"
            placeholder={translator("employee.employeeLogin.placeholder.search")}
            onSearch={(value) => handleOnSearch(value)}
            allowClear
          />
        </AntdCol>

        {/* <AntdCol span={4} offset={3}>
          <CustomColumnSelector columns={tableColumns} checkedList={checkedList} setCheckedList={setCheckedList} />
        </AntdCol> */}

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
          <AntdButton type="link" disabled={!isButtonEnabled} onClick={handleSendInvitationClick}>
            <AntdSpace>{translator("employee.employeeLogin.invitation")}</AntdSpace>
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
          dataSource={employeesList?.data?.map((item: IEmployeeApiResponseData) => ({
            ...item,
            key: item.attributes.user_org_uid,
          }))}
          columns={filteredColumns}
          isLoading={isLoading}
          onChange={handleTableChange}
        />
      </AntdFlex>
    </AntdFlex>
  );
};

export default EmployeeLoginsComponent;
