import { AntdButton, AntdCol, AntdFlex, AntdInput, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import React from "react";
import { ICastesComponent } from "@/features/Employees/EmployeesSettings/Masters/Castes/Castes";
import { CustomTable } from "@/shared/CustomTable";
import { castesColumns } from "@/features/Employees/EmployeesSettings/Masters/Castes/utils";
import { CREATE_CASTES } from "@/features/Employees/EmployeesSettings/Masters/Castes/constants";
import NewCustomModal from "@/shared/NewCustomModal";
import CastesModalBody from "@/features/Employees/EmployeesSettings/Masters/Castes/component/CastesModalBody";
import { SearchOutlined } from "@/core/AntdIconsWrappers";
import { themeConfig } from "@/ThemeConfig";

const { Text } = AntdTypography;
const formName = CREATE_CASTES;

const CastesComponent: React.FC<ICastesComponent> = ({
  toggleModalOpen,
  isModalOpen,
  form,
  handleOnCancel,
  handleFormSubmit,
  castesData,
  religionsValueLabelData,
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
        {/* Caste Title */}
        <AntdFlex gap="small" align="center">
          <AntdRow className="mb-0">
            <AntdCol className="mr-1">
              <Text className="fs-5 fw-bold">{translator("employeeMasters.castes.title")}</Text>
            </AntdCol>

            <AntdCol>
              {/* Search Bar */}
              <AntdInput
                className="rs-search-box fs-2 rs-search-box-clear wp-100"
                placeholder={translator("employeeMasters.castes.searchPlaceholder")}
                prefix={<SearchOutlined style={{ color: themeConfig.token.secondaryGrey }} />}
                onChange={(e) => handleOnSearch && handleOnSearch(e.target.value)}
                allowClear
              />
            </AntdCol>
          </AntdRow>
        </AntdFlex>

        <AntdFlex gap="small" align="center">
          {/* Import button */}
          <AntdButton disabled>{translator("employeeMasters.castes.import")}</AntdButton>

          {/* Add Caste */}
          <AntdButton onClick={toggleModalOpen} type="primary">
            {translator("employeeMasters.castes.addNewCaste")}
          </AntdButton>
        </AntdFlex>
      </AntdFlex>

      <AntdFlex justify="space-between" className="flex-1 ovf-y">
        <CustomTable
          dataSource={castesData || []}
          columns={castesColumns(religionsValueLabelData || [])}
          isPagination={{
            showQuickJumper: true,
            showSizeChanger: true,
            current: currentPage,
            pageSize: pageSize,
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
          title={translator("employeeMasters.castes.create")}
          primaryButtonText={translator("courseMaster.createButton")}
          cancelText={translator("courseMaster.cancelButton")}
          handleOnCancel={handleOnCancel}
          className="rs-org-modal rs-org-modal-md scrollable-modal"
          centered={true}
        >
          <CastesModalBody
            form={form}
            formName={formName}
            title={translator("employeeMasters.castes.create")}
            handleFormSubmit={handleFormSubmit}
            religionsValueLabelData={religionsValueLabelData || []}
          />
        </NewCustomModal>
      )}
    </AntdFlex>
  );
};

export default CastesComponent;
