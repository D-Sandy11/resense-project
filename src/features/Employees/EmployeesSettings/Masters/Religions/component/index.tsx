import { AntdButton, AntdCol, AntdFlex, AntdInput, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import React from "react";
import { IReligionsComponent } from "@/features/Employees/EmployeesSettings/Masters/Religions/Religions";
import { CustomTable } from "@/shared/CustomTable";
import { religionColumns } from "@/features/Employees/EmployeesSettings/Masters/Religions/utils";
import { CREATE_RELIGIONS } from "@/features/Employees/EmployeesSettings/Masters/Religions/constants";
import NewCustomModal from "@/shared/NewCustomModal";
import ReligionsModalBody from "@/features/Employees/EmployeesSettings/Masters/Religions/component/ReligionsModalBody";
import { SearchOutlined } from "@/core/AntdIconsWrappers";
import { themeConfig } from "@/ThemeConfig";

const { Text } = AntdTypography;
const formName = CREATE_RELIGIONS;

const ReligionsComponent: React.FC<IReligionsComponent> = ({
  toggleModalOpen,
  isModalOpen,
  form,
  handleOnCancel,
  handleFormSubmit,
  religionsData,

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
        {/* Religion Title */}
        <AntdFlex gap="small" align="center">
          <AntdRow className="mb-0">
            <AntdCol className="mr-1">
              <Text className="fs-5 fw-bold">{translator("employeeMasters.religions.title")}</Text>
            </AntdCol>

            <AntdCol>
              {/* Search Bar */}
              <AntdInput
                className="rs-search-box fs-2 rs-search-box-clear wp-100"
                placeholder={translator("employeeMasters.religions.searchPlaceholder")}
                prefix={<SearchOutlined style={{ color: themeConfig.token.secondaryGrey }} />}
                onChange={(e) => handleOnSearch && handleOnSearch(e.target.value)}
                allowClear
              />
            </AntdCol>
          </AntdRow>
        </AntdFlex>

        <AntdFlex gap="small" align="center">
          {/* Import button */}
          <AntdButton disabled>{translator("employeeMasters.religions.import")}</AntdButton>

          {/* Add Religion */}
          <AntdButton onClick={toggleModalOpen} type="primary">
            {translator("employeeMasters.religions.addNewReligion")}
          </AntdButton>
        </AntdFlex>
      </AntdFlex>

      <AntdFlex justify="space-between" className="flex-1 ovf-y">
        <CustomTable
          dataSource={religionsData || []}
          columns={religionColumns()}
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
          title={translator("employeeMasters.religions.create")}
          primaryButtonText={translator("courseMaster.createButton")}
          cancelText={translator("courseMaster.cancelButton")}
          handleOnCancel={handleOnCancel}
          className="rs-org-modal rs-org-modal-md scrollable-modal"
          centered={true}
        >
          <ReligionsModalBody
            form={form}
            formName={formName}
            title={translator("employeeMasters.religions.create")}
            handleFormSubmit={handleFormSubmit}
          />
        </NewCustomModal>
      )}
    </AntdFlex>
  );
};

export default ReligionsComponent;
