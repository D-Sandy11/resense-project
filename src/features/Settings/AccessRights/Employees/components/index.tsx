import React from "react";

import EmployeeModalBody from "@/features/Settings/AccessRights/Employees/components/EmployeeModalBody";

import { AntdButton, AntdFlex, AntdInput, AntdTypography } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import { SearchOutlined } from "@/core/AntdIconsWrappers";
import translator from "@/i18n/translator";
import CustomModal from "@/shared/CustomModal";

import { IEmployeeComponent } from "@/features/Settings/AccessRights/Employees/employee";
import { IEmployeeApiResponseData } from "@/features/Employees/EmployeesRecords/employeeRecord";

import { themeConfig } from "@/ThemeConfig";

const { Text } = AntdTypography;

const EmployeesComponent: React.FC<IEmployeeComponent> = ({
  employeesList,
  employeeCount,
  handleOnSearch,
  handleTableChange,
  pageSize,
  isLoading,
  selectedRowKeys,
  onSelectChange,
  filteredColumns,
  getAccessRightsData,
  isModalOpen,
  handleOnSubmit,
  handleOnCancel,
  multipleEmployeesList,
  handleOnAssignAccessEmployee,
}) => {
  return (
    <AntdFlex vertical gap="middle" className="flex-1 ovf-y p-1">
      <AntdFlex justify="space-between" gap="middle" align="center">
        <Text className="fs-5 fw-bold"> {translator("accessRights.employees.assignAccessRight")}</Text>
        <AntdFlex gap={10}>
          <AntdInput
            className="rs-search-box fs-3 rs-search-box-sm rs-search-box-clear"
            placeholder={translator("employee.employeeRecord.searchEmployeePlaceholder")}
            suffix={<SearchOutlined className="fs-6" style={{ color: themeConfig.token.secondaryGrey }} />}
            onBlur={(event) => handleOnSearch(event.target.value)}
            onChange={(event) => handleOnSearch(event.target.value)}
          />

          <AntdButton type="primary" onClick={handleOnAssignAccessEmployee} disabled={!selectedRowKeys.length}>
            {translator("accessRights.employees.assignAccessRight")}
          </AntdButton>
        </AntdFlex>
      </AntdFlex>

      <CustomTable
        scroll={{ y: "true" }}
        rowSelection={{ selectedRowKeys, onChange: onSelectChange }}
        isPagination={{
          showQuickJumper: true,
          pageSize: pageSize,
          total: employeeCount?.total_employees,
          showSizeChanger: true,
        }}
        dataSource={employeesList?.map((item: IEmployeeApiResponseData) => ({
          ...item,
          key: item.attributes.uid,
        }))}
        columns={filteredColumns}
        isLoading={isLoading}
        onChange={handleTableChange}
        className="rs-org-scroll-table"
      />

      {isModalOpen && (
        <CustomModal
          className="full-screen-modal"
          title="Access Rights - Employees"
          isOpen={isModalOpen}
          footer={null}
          closable={false}
          primaryButtonText="Save"
          cancelText="Cancel"
          handlePrimaryButtonClick={handleOnSubmit}
          handleOnCancel={handleOnCancel}
        >
          <EmployeeModalBody
            multipleEmployeesList={multipleEmployeesList}
            selectedRowKeys={selectedRowKeys}
            getAccessRightsData={getAccessRightsData}
          />
        </CustomModal>
      )}
    </AntdFlex>
  );
};

export default EmployeesComponent;
