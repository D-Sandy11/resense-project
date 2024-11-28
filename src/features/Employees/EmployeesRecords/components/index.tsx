import React from "react";

import CreateJoiningInformationContainer from "@/features/Employees/EmployeesRecords/containers/CreateJoiningInformationContainer";
import CreateEmployeeInformationModalBody from "@/features/Employees/EmployeesRecords/components/CreateEmployeeInformationModalBody";
import BulkCreateUploadAndInstructionsModal from "@/features/Employees/EmployeesRecords/components/BulkCreateUploadAndInstructionsModal";
import BulkCreatePreviewAndImportDataModal from "@/features/Employees/EmployeesRecords/components/BulkCreatePreviewAndImportDataModal";

import {
  AntdButton,
  AntdCard,
  AntdCol,
  AntdDivider,
  AntdDropdown,
  AntdFlex,
  AntdInput,
  AntdRow,
  AntdTypography,
  Breadcrumb,
  Typography,
} from "@/core/AntdWrappers";
import { CaretDownOutlined, DownloadOutlined, ProfileFilled, SearchOutlined } from "@/core/AntdIconsWrappers";
import { CustomTable } from "@/shared/CustomTable";
import CustomModal from "@/shared/CustomModal";
import CustomColumnSelector from "@/shared/CustomColumnSelector/index";
import translator from "@/i18n/translator";

import { IEmployeeComponent } from "@/features/Employees/EmployeesRecords/employeeRecord";
import { themeConfig } from "@/ThemeConfig";
import NewCustomDropdown from "@/shared/NewCustomDropDown";

const { Text } = Typography;

const EmployeeComponent: React.FC<IEmployeeComponent> = ({
  orgType,
  isCreateModalOpen,
  handleCreateClick,
  isBulkCreateModalOpen,
  menuData,
  handleOnCancel,
  handleBulkCreateCancel,
  isStep1,
  isBulkCreateStep1,
  employeesList,
  bulkEmployeeResponse,
  employeeCount,
  employeesFormFields,
  isLoading,
  employeeDropdownList,
  handleOnSubmitForm2,
  handleOnSubmitForm1,
  handleOnImportSubmit,
  handleOnSearch,
  handleSelectedStep,
  handleBulkCreateSelectedStep,
  handleTableChange,
  handleOnApply,
  handleOnDownload,
  handleFileUpload,
  handleEducationalUnitChange,
  checkedList,
  setCheckedList,
  selectedRowKeys,
  onSelectChange,
  filteredColumns,
  tableColumns,
  availableFilterColumns,
  setCurrentPage,
  setPageSize,
  pageSize,
  form,
  bulkCreateForm,
  handleValuesChange,
  displayNameOptions,
  isDisplayNameEnabled,
  handleDisplayNameChange,
  handleOnRowClick,
}) => {
  return (
    <AntdFlex vertical gap={24} className="flex-1 ovf-y">
      {/* Header Section */}
      <AntdFlex justify="space-between" align="center">
        <AntdFlex>
          <AntdTypography.Title level={5} className="fw-bold">
            {translator("employee.employeeRecord.title")}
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
                    {translator("employee.employeeRecord.title")}
                  </Text>
                ),
              },
            ]}
          />
        </AntdFlex>

        <AntdButton type="primary" onClick={handleCreateClick}>
          {translator("employee.employeeRecord.createButton")}
        </AntdButton>
      </AntdFlex>

      <AntdFlex vertical gap="middle" className="rs-card bg-light flex-1 ovf-y px-1 pt-1">
        {/* Employee Counts Section */}
        <AntdFlex gap="small">
          <Text className="fs-2" style={{ color: themeConfig.token.secondaryGrey }}>
            {translator("employee.employeeRecord.activeStaff")} -{" "}
            <Text className="fs-2 fw-semibold">{employeeCount?.total_active_employees}</Text>,
          </Text>
          <Text className="fs-2" style={{ color: themeConfig.token.secondaryGrey }}>
            {translator("employee.employeeRecord.teachingStaff")} -{" "}
            <Text className="fs-2 fw-semibold">{employeeCount?.active_teaching_staff}</Text>,
          </Text>
          <Text className="fs-2" style={{ color: themeConfig.token.secondaryGrey }}>
            {translator("employee.employeeRecord.nonTeachingStaff")} -{" "}
            <Text className="fs-2 fw-semibold">{employeeCount?.active_non_teaching_staff}</Text>
          </Text>
        </AntdFlex>

        {/* Filters Section */}
        {availableFilterColumns.length > 0 && (
          <AntdCard className="rs-ord-add-card px-1">
            <AntdRow>
              {availableFilterColumns.map((data: { key: string; title: string; items: string }, index) => {
                return (
                  <AntdRow key={index} align={"middle"}>
                    <AntdCol>
                      {/* In place of CustomFilterSelector we ued NewCustomeDropdown it is checked by the dinesh and me working properly  if any changes reuired need to change*/}
                      <NewCustomDropdown
                        column={data.key}
                        title={data?.title}
                        items={employeeDropdownList?.[data.items]}
                        onApply={handleOnApply}
                      />
                    </AntdCol>
                    <AntdCol>
                      <AntdDivider type="vertical" className="py-1.5" style={{ height: "100%" }} />
                    </AntdCol>
                  </AntdRow>
                );
              })}
            </AntdRow>
          </AntdCard>
        )}

        {/* Search and Actions Section */}
        <AntdFlex justify="space-between">
          <AntdInput
            className="rs-search-box fs-3 p-0.5 rs-search-box-clear"
            placeholder={translator("employee.employeeRecord.searchEmployeePlaceholder")}
            prefix={<SearchOutlined className="pr-0.5" style={{ color: themeConfig.token.secondaryGrey }} />}
            onChange={(e) => handleOnSearch(e.target.value)}
            allowClear
          />
          <AntdFlex>
            <CustomColumnSelector columns={tableColumns} checkedList={checkedList} setCheckedList={setCheckedList} />
            <AntdButton
              type="link"
              disabled
              className="rs-org-btn-grey px-0.5"
              icon={<DownloadOutlined />}
              onClick={(e) => {
                e.preventDefault();
              }}
            >
              <AntdTypography.Text className="rs-org-btn-grey-text fs-3 fw-medium">
                {translator("employee.employeeRecord.downloadReports")}{" "}
              </AntdTypography.Text>
              <CaretDownOutlined className="rs-org-btn-grey-right-icon" />
            </AntdButton>
            <AntdDropdown overlay={menuData} trigger={["click"]}>
              <AntdButton type="link" className="rs-org-btn-grey px-0.5" icon={<ProfileFilled />}>
                <AntdTypography.Text className="rs-org-btn-grey-text fs-3 fw-medium">
                  {translator("employee.employeeRecord.bulkOperations")}
                </AntdTypography.Text>
                <CaretDownOutlined className="rs-org-btn-grey-right-icon" />
              </AntdButton>
            </AntdDropdown>
          </AntdFlex>
        </AntdFlex>

        {/* Employees Table Section */}
        <AntdFlex className="flex-1 ovf-auto">
          <CustomTable
            scroll={{ x: true, y: "true" }}
            rowSelection={{ selectedRowKeys, onChange: onSelectChange }}
            // onRow={handleOnRowClick}
            onRow={(record) => ({
              onClick: () => handleOnRowClick(record), // Attach row click event
            })}
            isPagination={{
              showQuickJumper: true,
              pageSize: pageSize,
              total: employeeCount?.total_employees,
              showTotal: (total, range) => (
                <AntdFlex className="pagination-total" gap={15}>
                  <AntdTypography.Text>
                    {translator("employee.employeeRecord.showing")}
                    <AntdTypography.Text strong>{range[1]}</AntdTypography.Text>{" "}
                    {translator("employee.employeeRecord.of")} {total}
                  </AntdTypography.Text>
                </AntdFlex>
              ),
              showSizeChanger: true,
              pageSizeOptions: ["10", "20", "50", "100", "200", "500"],
              onChange: (page, pageSize) => {
                setCurrentPage(page);
                setPageSize(pageSize);
              },
            }}
            dataSource={employeesList.map((item) => ({ ...item, key: item.id }))}
            columns={filteredColumns}
            isLoading={isLoading}
            onChange={handleTableChange}
            className="rs-org-scroll-table custom-pagination"
          />
        </AntdFlex>

        {/* Modal for Creating Employee */}
        {isCreateModalOpen && (
          <CustomModal
            className="full-screen-modal"
            title={translator("employee.employeeRecord.modal.createTitle")}
            isOpen={isCreateModalOpen}
            footer={null}
            closable={false}
            primaryButtonText={
              isStep1
                ? translator("employee.employeeRecord.modal.nextButton")
                : translator("employee.employeeRecord.modal.createButton")
            }
            cancelText={translator("employee.employeeRecord.modal.cancelButton")}
            handlePrimaryButtonClick={form.submit}
            handleOnCancel={handleOnCancel}
          >
            {isStep1 ? (
              <CreateEmployeeInformationModalBody
                employeeDropdownList={employeeDropdownList}
                form={form}
                handleOnSubmit={handleOnSubmitForm1}
                employeesFormFields={employeesFormFields}
                handleValuesChange={handleValuesChange}
                displayNameOptions={displayNameOptions}
                isDisplayNameEnabled={isDisplayNameEnabled}
                handleDisplayNameChange={handleDisplayNameChange}
              />
            ) : (
              <CreateJoiningInformationContainer
                orgType={orgType}
                employeeDropdownList={employeeDropdownList}
                form={form}
                handleOnSubmit={handleOnSubmitForm2}
                handleSelectedStep={handleSelectedStep}
                employeesFormFields={employeesFormFields}
              />
            )}
          </CustomModal>
        )}

        {/* Modal for Employee Bulk Create*/}
        {isBulkCreateModalOpen && (
          <CustomModal
            className="full-screen-modal"
            title={translator("employee.employeeRecord.modal.createBulkEmployeesTitle")}
            isOpen={isBulkCreateModalOpen}
            footer={null}
            closable={true}
            primaryButtonText={translator("employee.employeeRecord.modal.importButton")}
            cancelText={translator("employee.employeeRecord.modal.cancelButton")}
            handlePrimaryButtonClick={handleOnImportSubmit}
            isPrimaryButtonDisabled={!bulkEmployeeResponse?.can_import}
            handleOnCancel={handleBulkCreateCancel}
          >
            {isBulkCreateStep1 ? (
              <BulkCreateUploadAndInstructionsModal
                orgType={orgType}
                employeeDropdownList={employeeDropdownList}
                handleBulkCreateSelectedStep={handleBulkCreateSelectedStep}
                handleOnDownload={handleOnDownload}
                handleFileUpload={handleFileUpload}
                handleEducationalUnitChange={handleEducationalUnitChange}
                bulkCreateForm={bulkCreateForm}
              />
            ) : (
              <BulkCreatePreviewAndImportDataModal
                tableColumns={tableColumns}
                handleFileUpload={handleFileUpload}
                bulkEmployeeResponse={bulkEmployeeResponse}
                employeesFormFields={employeesFormFields}
                handleBulkCreateSelectedStep={handleBulkCreateSelectedStep}
              />
            )}
          </CustomModal>
        )}
      </AntdFlex>
    </AntdFlex>
  );
};

export default EmployeeComponent;
