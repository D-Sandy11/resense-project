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
  isModalOpen,
  handleOnSubmit,
  handleOnCancel,
  multipleEmployeesList,
  handleOnAssignAccessEmployee,
  toggleModal,
  getAccessRightsData,
  accessRightsData,
}) => {
  return (
    <AntdFlex vertical gap="middle" className="flex-1 ovf-y p-1">
      <AntdFlex justify="space-between" gap="middle" align="center">
        <Text className="fs-5 fw-bold"> {translator("accessRights.employees.employees")}</Text>
        <AntdFlex gap={10}>
          <AntdInput
            className="rs-search-box fs-3 p-0.5 rs-search-box-clear"
            placeholder={translator("employee.employeeRecord.searchEmployeePlaceholder")}
            prefix={<SearchOutlined className="pr-0.5" style={{ color: themeConfig.token.secondaryGrey }} />}
            onBlur={(event) => handleOnSearch(event.target.value)}
            onChange={(event) => handleOnSearch(event.target.value)}
            allowClear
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
          title={
            selectedRowKeys.length === 1
              ? translator("accessRights.modal.accessEmployeeTitle")
              : translator("accessRights.modal.accessMultipleEmployeesTitle")
          }
          isOpen={isModalOpen}
          footer={null}
          closable={false}
          primaryButtonText={translator("accessRights.modal.primaryButtonText")}
          cancelText={translator("accessRights.modal.cancelText")}
          handlePrimaryButtonClick={handleOnSubmit}
          handleOnCancel={handleOnCancel}
        >
          <EmployeeModalBody
            multipleEmployeesList={multipleEmployeesList}
            selectedRowKeys={selectedRowKeys}
            toggleModal={toggleModal}
            getAccessRightsData={getAccessRightsData}
            accessRightsData={accessRightsData}
          />
        </CustomModal>
      )}
    </AntdFlex>
  );
};

export default EmployeesComponent;
