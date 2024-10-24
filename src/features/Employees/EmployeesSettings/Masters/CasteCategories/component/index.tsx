import { AntdButton, AntdCol, AntdFlex, AntdInput, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import React from "react";
import { ICasteCategoriesComponent } from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/CasteCategories";
import { CustomTable } from "@/shared/CustomTable";
import { casteCategoriesColumns } from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/utils";
import { CREATE_CASTE_CATEGORIES } from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/constants";
import NewCustomModal from "@/shared/NewCustomModal";
import CasteCategoriesModalBody from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/component/CasteCategoriesModalBody";
import { SearchOutlined } from "@/core/AntdIconsWrappers";
import { themeConfig } from "@/ThemeConfig";

const { Text } = AntdTypography;
const formName = CREATE_CASTE_CATEGORIES;

const CasteCategoriesComponent: React.FC<ICasteCategoriesComponent> = ({
  toggleModalOpen,
  isModalOpen,
  form,
  handleOnCancel,
  handleFormSubmit,
  casteCategoriesData,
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
        {/* Caste Category Title */}
        <AntdFlex gap="small" align="center">
          <AntdRow className="mb-0">
            <AntdCol className="mr-1">
              <Text className="fs-5 fw-bold">{translator("employeeMasters.casteCategories.title")}</Text>
            </AntdCol>

            <AntdCol>
              {/* Search Bar */}
              <AntdInput
                className="rs-search-box fs-2 rs-search-box-clear wp-100"
                placeholder={translator("employeeMasters.casteCategories.searchPlaceholder")}
                prefix={<SearchOutlined style={{ color: themeConfig.token.secondaryGrey }} />}
                onChange={(e) => handleOnSearch && handleOnSearch(e.target.value)}
                allowClear
              />
            </AntdCol>
          </AntdRow>
        </AntdFlex>

        <AntdFlex gap="small" align="center">
          {/* Import button */}
          <AntdButton disabled>{translator("employeeMasters.casteCategories.import")}</AntdButton>

          {/* Add Caste Category */}
          <AntdButton onClick={toggleModalOpen} type="primary">
            {translator("employeeMasters.casteCategories.addNewCasteCategories")}
          </AntdButton>
        </AntdFlex>
      </AntdFlex>

      <AntdFlex justify="space-between" className="flex-1 ovf-y">
        <CustomTable
          dataSource={casteCategoriesData || []}
          columns={casteCategoriesColumns()}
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
          title={translator("employeeMasters.casteCategories.create")}
          primaryButtonText={translator("courseMaster.createButton")}
          cancelText={translator("courseMaster.cancelButton")}
          handleOnCancel={handleOnCancel}
          className="rs-org-modal rs-org-modal-md scrollable-modal"
          centered={true}
        >
          <CasteCategoriesModalBody
            form={form}
            formName={formName}
            title={translator("employeeMasters.casteCategories.create")}
            handleFormSubmit={handleFormSubmit}
          />
        </NewCustomModal>
      )}
    </AntdFlex>
  );
};

export default CasteCategoriesComponent;
