import React from "react";

import { IEmployeeNumberSeriesComponent } from "@/features/Employees/EmployeesSettings/Masters/EmployeeNumberSeries/EmployeeNumberSeries";

import { AntdButton, AntdCol, AntdFlex, AntdInput, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import { SearchOutlined } from "@/core/AntdIconsWrappers";
import { themeConfig } from "@/ThemeConfig";
import { CustomTable } from "@/shared/CustomTable";
import { employeeNumberSeriesColumns } from "@/features/Employees/EmployeesSettings/Masters/EmployeeNumberSeries/utils";
import NewCustomModal from "@/shared/NewCustomModal";
import { CREATE_EMPLOYEE_NUMBER_SERIES } from "@/features/Employees/EmployeesSettings/Masters/EmployeeNumberSeries/constants";
import EmployeeNumberSeriesModalBody from "@/features/Employees/EmployeesSettings/Masters/EmployeeNumberSeries/component/EmployeeNumberSeriesModalBody";

const { Text } = AntdTypography;
const formName = CREATE_EMPLOYEE_NUMBER_SERIES;

const EmployeeNumberSeriesComponent: React.FC<IEmployeeNumberSeriesComponent> = ({
  toggleModalOpen,
  isModalOpen,
  form,
  handleOnCancel,
  handleFormSubmit,
  employeeNumberSeriesData,
  currentPage,
  length,
  setCurrentPage,
  pageSize,
  setPageSize,
  handleTableChange,
  handleOnSearch,
}) => {
  return (
    <AntdFlex vertical gap="middle" className="flex-1 ovf-y p-1">
      <AntdFlex justify="space-between">
        {/* Employee Number Series Title */}
        <AntdFlex gap="small" align="center">
          <AntdRow className="mb-0">
            <AntdCol className="mr-1">
              <Text className="fs-5 fw-bold">{translator("employeeMasters.employeeNumberSeries.title")}</Text>
            </AntdCol>

            <AntdCol flex="auto">
              {/* Search Bar */}
              <AntdInput
                className="rs-search-box fs-2 rs-search-box-clear"
                placeholder={translator("employeeMasters.employeeNumberSeries.searchPlaceholder")}
                prefix={<SearchOutlined style={{ color: themeConfig.token.secondaryGrey }} />}
                onChange={(e) => handleOnSearch && handleOnSearch(e.target.value)}
                allowClear
              />
            </AntdCol>
          </AntdRow>
        </AntdFlex>

        <AntdFlex gap="small" align="center">
          {/* Add Employee Number Series */}
          <AntdButton onClick={toggleModalOpen} type="primary">
            {translator("employeeMasters.employeeNumberSeries.addNewSeries")}
          </AntdButton>
        </AntdFlex>
      </AntdFlex>

      {/* Employee Number Series Table */}
      <AntdFlex justify="space-between" className="flex-1 ovf-y">
        <CustomTable
          dataSource={employeeNumberSeriesData || []}
          columns={employeeNumberSeriesColumns()}
          isPagination={{
            showQuickJumper: true,
            showSizeChanger: true,
            pageSize: pageSize,
            current: currentPage,
            total: length,
            onChange: (page, pageSize) => {
              setCurrentPage(page);
              setPageSize(pageSize);
            },
          }}
          onChange={(pagination: { current?: number; pageSize?: number }) => {
            handleTableChange(pagination);
          }}
          className="rs-org-scroll-table"
        />
      </AntdFlex>

      {isModalOpen && (
        <NewCustomModal
          form={form}
          formName={formName}
          isOpen={isModalOpen}
          closable={false}
          footer={null}
          handleOnCancel={handleOnCancel}
          title={translator("employeeMasters.employeeNumberSeries.create")}
          primaryButtonText={translator("courseMaster.createButton")}
          cancelText={translator("courseMaster.cancelButton")}
          className="rs-org-modal rs-org-modal-md scrollable-modal"
          centered={true}
        >
          <EmployeeNumberSeriesModalBody
            form={form}
            formName={formName}
            handleFormSubmit={handleFormSubmit}
            title={translator("employeeMasters.employeeNumberSeries.create")}
            // isDeleteAction={isDeleteAction}
          />
        </NewCustomModal>
      )}
    </AntdFlex>
  );
};

export default EmployeeNumberSeriesComponent;
