import { AntdButton, AntdCol, AntdFlex, AntdInput, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import React from "react";
import { ISalutationsComponent } from "@/features/Employees/EmployeesSettings/Masters/Salutations/Salutations";
import { CustomTable } from "@/shared/CustomTable";
import { salutationsColumns } from "@/features/Employees/EmployeesSettings/Masters/Salutations/utils";
import { CREATE_SALUTATIONS } from "@/features/Employees/EmployeesSettings/Masters/Salutations/constants";
import NewCustomModal from "@/shared/NewCustomModal";
import SalutationsModalBody from "@/features/Employees/EmployeesSettings/Masters/Salutations/component/SalutationsModalBody";
import { SearchOutlined } from "@/core/AntdIconsWrappers";
import { themeConfig } from "@/ThemeConfig";

const { Text } = AntdTypography;
const formName = CREATE_SALUTATIONS;

const SalutationsComponent: React.FC<ISalutationsComponent> = ({
  toggleModalOpen,
  isModalOpen,
  form,
  handleOnCancel,
  handleFormSubmit,
  removeField,
  addNewField,
  fetchSalutationsData,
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
        {/* Salutations Title */}
        <AntdFlex gap="small" align="center">
          <AntdRow className="mb-0">
            <AntdCol className="mr-1">
              <Text className="fs-5 fw-bold">{translator("employeeMasters.salutations.title")}</Text>
            </AntdCol>

            <AntdCol>
              {/* Search Bar */}
              <AntdInput
                className="rs-search-box fs-2 rs-search-box-clear wp-100"
                placeholder={translator("employeeMasters.salutations.searchPlaceholder")}
                prefix={<SearchOutlined style={{ color: themeConfig.token.secondaryGrey }} />}
                onChange={(e) => handleOnSearch && handleOnSearch(e.target.value)}
                allowClear
              />
            </AntdCol>
          </AntdRow>
        </AntdFlex>

        <AntdFlex gap="small" align="center">
          {/* Import button */}
          <AntdButton disabled>{translator("employeeMasters.salutations.import")}</AntdButton>

          {/* Add New Salutation */}
          <AntdButton onClick={toggleModalOpen} type="primary">
            {translator("employeeMasters.salutations.addNewSalutation")}
          </AntdButton>
        </AntdFlex>
      </AntdFlex>

      <AntdFlex justify="space-between" className="flex-1 ovf-y">
        <CustomTable
          dataSource={fetchSalutationsData || []}
          columns={salutationsColumns()}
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
          title={translator("employeeMasters.salutations.create")}
          primaryButtonText={translator("courseMaster.createButton")}
          cancelText={translator("courseMaster.cancelButton")}
          handleOnCancel={handleOnCancel}
          className="rs-org-modal rs-org-modal-md scrollable-modal"
          centered={true}
        >
          <SalutationsModalBody
            removeField={removeField}
            addNewField={addNewField}
            form={form}
            formName={formName}
            title={translator("employeeMasters.salutations.create")}
            handleFormSubmit={handleFormSubmit}
            // handleFormSubmit={handleFormSubmit}
          />
        </NewCustomModal>
      )}
    </AntdFlex>
  );
};

export default SalutationsComponent;
