import React from "react";

import DesignationModalBody from "@/features/Employees/EmployeesSettings/Masters/Designation/components/DesignationModalBody";

import { AntdButton, AntdCol, AntdFlex, AntdInput, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import CustomModal from "@/shared/CustomModal";
import translator from "@/i18n/translator";
import CustomDraggableRowTable from "@/shared/CustomDraggableRowsTable";
import { CustomTable } from "@/shared/CustomTable";

import {
  reorderColumns,
  designationColumn,
  CREATE_DESIGNATION_FORM,
  tableColumns,
} from "@/features/Employees/EmployeesSettings/Masters/Designation/utils";

import { IDataType, IDesignationProps } from "@/features/Employees/EmployeesSettings/Masters/employee_masters";
import { DiffOutlined, DownloadOutlined, SearchOutlined } from "@/core/AntdIconsWrappers";
import { themeConfig } from "@/ThemeConfig";
import NewCustomModal from "@/shared/NewCustomModal";
import BulkCreatePreviewAndImportDataModal from "@/features/Employees/EmployeesSettings/Masters/Salutations/component/BulkCreateAndPreview";
import BulkCreateUploadAndInstructionsModal from "@/features/Employees/EmployeesSettings/Masters/Salutations/component/BulkCreateUploadAndInstructionsModal";

const formName = CREATE_DESIGNATION_FORM;

const DesignationComponent: React.FC<IDesignationProps> = ({
  form,
  isModalOpen,
  data,
  toggleModalOpen,
  dataSource,
  fetchDesignationsData,
  handleFormSubmit,
  isReordering,
  handleCancelButtonClick,
  handleDoneButtonClick,
  handleReorderButtonClick,
  handleRowReorder,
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
  bulkDesignationResponse,
  toggleBulkCreateModal,
  handleOnImportSubmit,
  isBulkCreateModalOpen,
  isBulkCreateStep1,
  handleOnDownloadReport,
}) => {
  return (
    <AntdFlex vertical gap="middle" className="flex-1 ovf-y px-1 py-1.5">
      <AntdFlex justify="space-between">
        <AntdRow>
          <AntdCol className="mr-1">
            <AntdTypography.Text className="fs-5 fw-bold">
              {translator("employeeMasters.designation.title")}
            </AntdTypography.Text>
          </AntdCol>

          {!isReordering && (
            <AntdCol>
              {/* Search Bar */}
              <AntdInput
                className="rs-search-box fs-2 rs-search-box-clear wp-100"
                placeholder={translator("employeeMasters.designation.searchPlaceholder")}
                prefix={<SearchOutlined style={{ color: themeConfig.token.secondaryGrey }} />}
                onChange={(e) => handleOnSearch && handleOnSearch(e.target.value)}
                allowClear
              />
            </AntdCol>
          )}
        </AntdRow>

        <AntdFlex gap="small" align="center">
          {/* buttons on right side */}
          {/* Decider to show re-ordering or cancel button for re-order logic */}
          {!isReordering ? (
            <>
              <AntdButton onClick={handleReorderButtonClick} type="primary" ghost>
                {translator("employeeMasters.designation.reOrder")}
              </AntdButton>
            </>
          ) : (
            <>
              <AntdButton onClick={handleCancelButtonClick} type="primary" ghost>
                {translator("employeeMasters.designation.cancel")}
              </AntdButton>
              <AntdButton onClick={handleDoneButtonClick} type="primary">
                {translator("employeeMasters.designation.doneButton")}
              </AntdButton>
            </>
          )}

          {/* Download Report button */}
          <AntdButton type="link" icon={<DownloadOutlined />} onClick={handleOnDownloadReport}>
            {translator("timetable.button.downloadReport")}
          </AntdButton>

          {/* Import button */}
          <AntdButton type="link" icon={<DiffOutlined />} onClick={toggleBulkCreateModal}>
            {translator("employeeMasters.salutations.import")}
          </AntdButton>

          <AntdButton onClick={toggleModalOpen} type="primary">
            {translator("employeeMasters.designation.addDesignationButton")}
          </AntdButton>
        </AntdFlex>
      </AntdFlex>

      <AntdFlex className="flex-1 ovf-y ">
        {!isReordering ? (
          <CustomTable
            dataSource={isReordering ? dataSource : fetchDesignationsData}
            columns={designationColumn()}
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
        ) : (
          <CustomDraggableRowTable<IDataType>
            data={data}
            columns={reorderColumns}
            rowKey="key"
            onRowReorder={handleRowReorder}
          />
        )}
      </AntdFlex>

      {isModalOpen && (
        <NewCustomModal
          form={form}
          formName={formName}
          isOpen={isModalOpen}
          closable={false}
          footer={null}
          title={translator("employeeMasters.designation.createTitle")}
          primaryButtonText={translator("employeeMasters.createButton")}
          cancelText={translator("courseMaster.cancelButton")}
          handleOnCancel={handleOnCancel}
          className="rs-org-modal rs-org-modal-md scrollable-modal"
          centered={true}
        >
          <DesignationModalBody
            form={form}
            formName={formName}
            title={translator("employeeMasters.designation.createTitle")}
            handleFormSubmit={handleFormSubmit}
          />
        </NewCustomModal>
      )}
      {isBulkCreateModalOpen && (
        <CustomModal
          className="full-screen-modal"
          title={translator("employeeMasters.gender.createBulkGendersTitle")}
          isOpen={isBulkCreateModalOpen}
          footer={null}
          closable={true}
          primaryButtonText={translator("employee.employeeRecord.modal.importButton")}
          cancelText={translator("employee.employeeRecord.modal.cancelButton")}
          handlePrimaryButtonClick={handleOnImportSubmit}
          isPrimaryButtonDisabled={!bulkDesignationResponse?.can_import}
          handleOnCancel={handleBulkCreateCancel}
        >
          {isBulkCreateStep1 ? (
            <BulkCreateUploadAndInstructionsModal
              handleOnDownload={handleOnDownload}
              handleFileUpload={handleFileUpload}
            />
          ) : (
            <BulkCreatePreviewAndImportDataModal
              tableColumns={tableColumns}
              handleFileUpload={handleFileUpload}
              bulkEmployeeResponse={bulkDesignationResponse}
              handleBulkCreateSelectedStep={handleBulkCreateSelectedStep}
              employeesFormFields={undefined}
            />
          )}
        </CustomModal>
      )}
    </AntdFlex>
  );
};

export default DesignationComponent;
