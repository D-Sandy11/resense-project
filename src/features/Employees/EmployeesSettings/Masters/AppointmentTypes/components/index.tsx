import React from "react";

import AppointmentModalBody from "@/features/Employees/EmployeesSettings/Masters/AppointmentTypes/components/AppointmentModalBody";

import { AntdButton, AntdCol, AntdFlex, AntdInput, AntdRow, AntdTypography } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

import { IAppointmentTypeComponent } from "@/features/Employees/EmployeesSettings/Masters/employee_masters";
import { appointmentColumn, tableColumns } from "@/features/Employees/EmployeesSettings/Masters/AppointmentTypes/utils";

import { CustomTable } from "@/shared/CustomTable";
import CustomModal from "@/shared/CustomModal";
import NewCustomModal from "@/shared/NewCustomModal";
import BulkCreateUploadAndInstructionsModal from "@/features/Employees/EmployeesSettings/Masters/Salutations/component/BulkCreateUploadAndInstructionsModal";
import BulkCreatePreviewAndImportDataModal from "@/features/Employees/EmployeesSettings/Masters/Salutations/component/BulkCreateAndPreview";

import { appointmentForm } from "@/features/Employees/EmployeesSettings/constants";

import { DiffOutlined, DownloadOutlined, SearchOutlined } from "@/core/AntdIconsWrappers";
import { themeConfig } from "@/ThemeConfig";

const formName = appointmentForm;

const AppointmentTypesComponent: React.FC<IAppointmentTypeComponent> = ({
  form,
  isModalOpen,
  toggleModalOpen,
  handleFormSubmit,
  fetchAppointmentData,
  isLoading,
  handleOnCancel,
  currentPage,
  length,
  setCurrentPage,
  pageSize,
  setPageSize,
  handleTableChange,
  handleOnSearch,
  handleBulkCreateSelectedStep,
  handleOnDownload,
  handleFileUpload,
  handleBulkCreateCancel,
  bulkAppointmentTypeResponse,
  toggleBulkCreateModal,
  handleOnImportSubmit,
  isBulkCreateModalOpen,
  isBulkCreateStep1,
  handleOnDownloadReport,
}) => {
  return (
    <AntdFlex vertical gap="middle" className="flex-1 ovf-y px-1 py-1.5">
      <AntdFlex justify="space-between">
        {/* Appointment Types Title */}
        <AntdRow>
          <AntdCol className="mr-1">
            <AntdFlex gap="small" align="center">
              <AntdTypography.Text className="fs-5 fw-bold">
                {translator("employeeMasters.appointments.title")}
              </AntdTypography.Text>
            </AntdFlex>
          </AntdCol>

          <AntdCol>
            {/* Search Bar */}
            <AntdInput
              className="rs-search-box fs-2 rs-search-box-clear wp-100"
              placeholder={translator("employeeMasters.appointments.searchPlaceholder")}
              prefix={<SearchOutlined style={{ color: themeConfig.token.secondaryGrey }} />}
              onChange={(e) => handleOnSearch && handleOnSearch(e.target.value)}
              allowClear
            />
          </AntdCol>
        </AntdRow>

        <AntdFlex gap="small" align="center">
          {/* Download Report button */}
          <AntdButton type="link" icon={<DownloadOutlined />} onClick={handleOnDownloadReport}>
            {translator("timetable.button.downloadReport")}
          </AntdButton>

          {/* Import button */}
          <AntdButton type="link" icon={<DiffOutlined />} onClick={toggleBulkCreateModal}>
            {translator("employeeMasters.salutations.import")}
          </AntdButton>

          <AntdButton onClick={toggleModalOpen} type="primary">
            {translator("employeeMasters.appointments.addAppointmentsButton")}
          </AntdButton>
        </AntdFlex>
      </AntdFlex>

      {/* Appointment Types Table */}
      <AntdFlex className="flex-1 ovf-y">
        <CustomTable
          isLoading={isLoading}
          dataSource={fetchAppointmentData}
          columns={appointmentColumn()}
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
          title={translator("employeeMasters.appointments.createTitle")}
          primaryButtonText={translator("employeeMasters.createButton")}
          cancelText={translator("courseMaster.cancelButton")}
          handleOnCancel={handleOnCancel}
          className="rs-org-modal rs-org-modal-md scrollable-modal"
          centered={true}
        >
          <AppointmentModalBody
            form={form}
            formName={formName}
            title={translator("employeeMasters.appointments.createTitle")}
            handleFormSubmit={handleFormSubmit}
          />
        </NewCustomModal>
      )}

      {isBulkCreateModalOpen && (
        <CustomModal
          className="full-screen-modal"
          title={translator("employeeMasters.appointments.createBulkAppointmentTypesTitle")}
          isOpen={isBulkCreateModalOpen}
          footer={null}
          closable={true}
          primaryButtonText={translator("employee.employeeRecord.modal.importButton")}
          cancelText={translator("employee.employeeRecord.modal.cancelButton")}
          handlePrimaryButtonClick={handleOnImportSubmit}
          isPrimaryButtonDisabled={!bulkAppointmentTypeResponse?.can_import}
          handleOnCancel={handleBulkCreateCancel}
        >
          {isBulkCreateStep1 ? (
            <BulkCreateUploadAndInstructionsModal
              handleOnDownload={handleOnDownload}
              handleFileUpload={handleFileUpload}
            />
          ) : (
            <BulkCreatePreviewAndImportDataModal
              tableColumns={tableColumns()}
              handleFileUpload={handleFileUpload}
              bulkEmployeeResponse={bulkAppointmentTypeResponse}
              handleBulkCreateSelectedStep={handleBulkCreateSelectedStep}
              employeesFormFields={undefined}
            />
          )}
        </CustomModal>
      )}
    </AntdFlex>
  );
};
export default AppointmentTypesComponent;
