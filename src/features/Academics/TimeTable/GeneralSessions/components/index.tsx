import { ImportOutlined, DiffOutlined, DownloadOutlined, SearchOutlined } from "@/core/AntdIconsWrappers";
import { AntdFlex, AntdButton, AntdTypography, AntdInput } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import React from "react";
import { categoryColumns, tableColumns } from "../utils";
import { CustomTable } from "@/shared/CustomTable";
// import NewCustomModal from "@/shared/NewCustomModal";
import { themeConfig } from "@/ThemeConfig";
import NewCustomModal from "@/shared/NewCustomModal";
import { CREATE_FORM } from "../constants";
import CreateGeneralSessionModal from "./CreateSessionModal";
import CustomModal from "@/shared/CustomModal";
import BulkCreateUploadAndInstructionsModal from "./CreateBulkInstructions";
import BulkCreatePreviewAndImportDataModal from "./BulkCreateAndPreview";
import { IGeneralSessionsComponentProps } from "../GeneralSession";

const GeneralSessionsComponent: React.FC<IGeneralSessionsComponentProps> = ({
  form,
  data,
  handleOnSearch,
  toggleModal,
  isModalOpen,
  setCurrentPage,
  setPageSize,
  handleTableChange,
  handleFormSubmit,
  handleOnCancel,
  isLoading,
  pageSize,
  totalRecords,
  handleOnDownloadReport,
  isBulkCreateModalOpen,
  toggleBulkCreateModal,
  handleOnImportSubmit,
  bulkEmployeeResponse,
  handleBulkCreateCancel,
  isBulkCreateStep1,
  handleOnDownload,
  handleFileUpload,
  handleBulkCreateSelectedStep,
}) => {
  return (
    <>
      <AntdFlex vertical gap={12} className="flex-1 ovf-y" style={{ padding: "19px" }}>
        <AntdFlex justify="space-between" align="center">
          <AntdTypography.Title level={5} className="fw-bold">
            {translator("timetable.childTitle1")}
          </AntdTypography.Title>
        </AntdFlex>
        <AntdFlex vertical gap="middle" className="rs-card bg-light flex-1 ovf-y px-1 pt-1">
          {/* </AntdCol> */}

          <AntdFlex justify="space-between">
            <AntdInput
              allowClear
              className="rs-search-box fs-3 py-0.5 rs-search-box-clear wp-100"
              placeholder={translator("timetable.placeholder.searchPlaceholder")}
              prefix={<SearchOutlined style={{ color: themeConfig.token.secondaryGrey }} />}
              onChange={(e) => handleOnSearch(e.target.value)}
            />
            <AntdFlex>
              <AntdButton
                className="rs-org-btn-icon"
                type="link"
                disabled={false}
                icon={<DownloadOutlined />}
                onClick={handleOnDownloadReport}
              >
                {translator("timetable.button.downloadReport")}
              </AntdButton>
              <AntdButton onClick={toggleModal} type="link" icon={<ImportOutlined />}>
                {translator("timetable.generalSessionTitle")}
              </AntdButton>
              <AntdButton type="link" onClick={toggleBulkCreateModal} icon={<DiffOutlined />}>
                {translator("timetable.button.bulkImport")}
              </AntdButton>
            </AntdFlex>
          </AntdFlex>

          {/* Table Section */}
          <AntdFlex className="flex-1 ovf-auto mt-1 mx-1">
            <CustomTable
              scroll={{ x: true, y: "true" }}
              dataSource={data}
              columns={categoryColumns()}
              isLoading={isLoading}
              isPagination={{
                total: totalRecords,
                showQuickJumper: true,
                pageSize: pageSize,
                showSizeChanger: true,
                pageSizeOptions: ["10", "20", "50", "100", "200", "500"],
                onChange: (page, pageSize) => {
                  setCurrentPage(page);
                  setPageSize(pageSize);
                },
              }}
              onChange={(pagination: { current: number; pageSize: number }, filters: Record<string, string[]>) => {
                handleTableChange(pagination, filters); // Handle pagination and filters
              }}
              className="rs-org-scroll-table custom-pagination"
            />
          </AntdFlex>
          {/* THIS IS FOR CREATE MODAL */}
          {isModalOpen && (
            <NewCustomModal
              form={form}
              formName={CREATE_FORM}
              title={translator("timetable.generalSessionTitle")}
              isOpen={isModalOpen}
              closable={false}
              centered={true}
              primaryButtonText={translator("timetable.button.create")}
              cancelText={translator("timetable.button.cancel")}
              handleOnCancel={handleOnCancel}
              className="rs-org-modal rs-org-modal-md scrollable-modal"
            >
              <CreateGeneralSessionModal form={form} formName={CREATE_FORM} handleFormSubmit={handleFormSubmit} />
            </NewCustomModal>
          )}
        </AntdFlex>
      </AntdFlex>
      {isBulkCreateModalOpen && (
        <CustomModal
          className="full-screen-modal"
          title={translator("timetable.modal.createBulkGeneralSession")}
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
              handleOnDownload={handleOnDownload}
              handleFileUpload={handleFileUpload}
            />
          ) : (
            // <h1>SOmething needed</h1>
            <BulkCreatePreviewAndImportDataModal
              tableColumns={tableColumns}
              handleFileUpload={handleFileUpload}
              bulkEmployeeResponse={bulkEmployeeResponse}
              handleBulkCreateSelectedStep={handleBulkCreateSelectedStep}
            />
          )}
        </CustomModal>
      )}
    </>
  );
};

export default GeneralSessionsComponent;
