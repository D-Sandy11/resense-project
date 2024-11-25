import React from "react";

import {
  AntdButton,
  AntdCard,
  AntdCol,
  AntdDivider,
  AntdFlex,
  AntdInput,
  AntdRow,
  AntdSpace,
  AntdTypography,
  Breadcrumb,
  Typography,
} from "@/core/AntdWrappers";

import {
  IEmployeeLoginsComponentProps,
  IEmployeeApiResponseData,
} from "@/features/Employees/EmployeeLogins/EmployeeLogins";

import { CaretDownOutlined, ProfileFilled, SearchOutlined } from "@/core/AntdIconsWrappers";
import CustomFilterSelector from "@/shared/CustomFilterSelector";
import { CustomTable } from "@/shared/CustomTable";
import translator from "@/i18n/translator";

import { DEPARTMENT_TYPE_OPTIONS } from "@/features/Employees/EmployeeLogins/utils";
import { themeConfig } from "@/ThemeConfig";

const { Text } = Typography;

const EmployeeLoginsComponent: React.FC<IEmployeeLoginsComponentProps> = ({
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
    <AntdFlex vertical className="flex-1 ovf-y">
      {/* Header Section */}
      <AntdFlex vertical gap={24} className="flex-1 ovf-y">
        <AntdFlex justify="space-between" align="center" className="mb-0.25">
          <AntdFlex>
            <AntdTypography.Title className="fw-bold" level={5}>
              {translator("employee.employeeLogin.title")}
            </AntdTypography.Title>
            <Breadcrumb
              className="ml-1 pt-0.25"
              style={{ fontSize: "12px" }}
              items={[
                {
                  title: translator("employee.employeeRecord.parentTitle"),
                },
                {
                  title: (
                    <Text className="fs-3" style={{ color: "blue" }}>
                      {translator("employee.employeeLogin.title")}
                    </Text>
                  ),
                },
              ]}
            />
          </AntdFlex>
        </AntdFlex>

        <AntdFlex vertical gap="middle" className="rs-card bg-light flex-1 ovf-y px-1 pt-1">
          {/* Employee Counts Section */}
          <AntdFlex gap="small">
            <Text className="fs-2" style={{ color: themeConfig.token.secondaryGrey }}>
              {translator("employee.employeeRecord.activeStaff")} -{" "}
              <Text className="fw-semibold">{employeeCount?.total_active_employees}</Text>,
            </Text>
            <Text className="fs-2" style={{ color: themeConfig.token.secondaryGrey }}>
              {translator("employee.employeeRecord.teachingStaff")} -{" "}
              <Text className="fw-semibold">{employeeCount?.active_teaching_staff}</Text>,
            </Text>
            <Text className="fs-2" style={{ color: themeConfig.token.secondaryGrey }}>
              {translator("employee.employeeRecord.nonTeachingStaff")} -{" "}
              <Text className="fw-semibold">{employeeCount?.active_non_teaching_staff}</Text>
            </Text>
          </AntdFlex>
          {/* Filters Section */}
          <AntdCard className="rs-ord-add-card px-1">
            <AntdRow gutter={16} align={"middle"}>
              <AntdRow>
                <AntdCol>
                  <CustomFilterSelector
                    column="department_type"
                    title="Department Type"
                    items={DEPARTMENT_TYPE_OPTIONS()}
                    onApply={handleOnApply}
                  />
                </AntdCol>

                <AntdCol>
                  <AntdDivider type="vertical" className="py-1.5" style={{ height: "100%" }} />
                </AntdCol>
              </AntdRow>
            </AntdRow>
          </AntdCard>
          {/* Search and Actions Section */}
          <AntdRow gutter={50}>
            <AntdCol span={7}>
              <AntdInput
                className="rs-search-box fs-3 p-0.5 rs-search-box-clear"
                placeholder={translator("employee.employeeLogin.placeholder.search")}
                prefix={<SearchOutlined className="pr-0.5" style={{ color: themeConfig.token.secondaryGrey }} />}
                onChange={(e) => handleOnSearch(e.target.value)}
                allowClear
              />
            </AntdCol>

            {/* TODO: will update this on cliick, when the download report API is available */}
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
          <AntdFlex className="flex-1 ovf-auto">
            <CustomTable
              scroll={{ x: true, y: "true" }}
              rowSelection={{ selectedRowKeys, onChange: onSelectChange }}
              isPagination={{
                showQuickJumper: true,
                pageSize: pageSize,
                total: employeeCount?.total_employees,
                showSizeChanger: true,
                onChange: (page, pageSize) => {
                  setCurrentPage(page);
                  setPageSize(pageSize);
                },
              }}
              dataSource={employeesList?.map((item: IEmployeeApiResponseData) => ({
                ...item,
                key: item.attributes.user_org_uid,
              }))}
              columns={filteredColumns}
              isLoading={isLoading}
              onChange={handleTableChange}
              className="rs-org-scroll-table"
            />
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>
    </AntdFlex>
  );
};

export default EmployeeLoginsComponent;
