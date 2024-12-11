import React from "react";

import EducationalUnitModalBody from "@/features/Settings/EducationalUnit/components/EducationalUnitModalBody";

import NewCustomModal from "@/shared/NewCustomModal";
import { CustomTable } from "@/shared/CustomTable";

import translator from "@/i18n/translator";
import { AntdButton, AntdFlex, AntdInput, AntdSelect, AntdTypography, Typography } from "@/core/AntdWrappers";

import { columns } from "@/features/Settings/EducationalUnit/utils";

import { IEducationalUnitComponent } from "@/features/Settings/EducationalUnit/educational";
import { SearchOutlined } from "@/core/AntdIconsWrappers";
import { themeConfig } from "@/ThemeConfig";

const { Title } = Typography;

const EducationalUnitComponent: React.FC<IEducationalUnitComponent> = ({
  isModalOpen,
  handleCreateClick,
  handleOnCancel,
  educationalUnitList,
  campusList,
  onCampusSelect,
  selectedCampus,
  establishmentYearOptions,
  isLoading,
  handleCampusChange,
  form,
  formName,
  handleOnSubmit,
  handleOnSearch,
}) => {
  return (
    <AntdFlex vertical gap={16} className="flex-1 ovf-y">
      <AntdFlex justify="space-between" className="rs-sub-page-head">
        <Title level={5} className="fw-bold">
          {translator("settings.educationalUnit.title")}
        </Title>
        <AntdFlex align="center" className="wp30">
          <AntdTypography.Text className="fs-3 text-nowrap p-0.75">
            {translator("settings.educationalUnit.modal.campusLabel") + " "}
          </AntdTypography.Text>
          <AntdSelect
            placeholder={translator("academicHolidays.placeholder.selectEducationaList")}
            onChange={onCampusSelect}
            value={selectedCampus}
            options={campusList}
            showSearch
            filterOption={(input, option) =>
              typeof option?.label === "string" && option.label.toLowerCase().includes(input.toLowerCase())
            }
            className="wp100"
          />
        </AntdFlex>
      </AntdFlex>
      <AntdFlex justify="space-between">
        <AntdInput
          allowClear
          className="rs-search-box fs-3 py-0.5 rs-search-box-clear wp-100"
          placeholder={translator("settings.educationalUnit.modal.searchPlaceholder")}
          prefix={<SearchOutlined style={{ color: themeConfig.token.secondaryGrey }} />}
          onChange={(e) => handleOnSearch(e.target.value)}
        />
        <AntdButton type="primary" onClick={handleCreateClick}>
          {translator("settings.educationalUnit.createButtonTitle")}
        </AntdButton>
      </AntdFlex>
      <AntdFlex className="rs-page-content flex-1 ovf-y flex-column">
        <AntdFlex className="rs-card bg-light p-1">
          <AntdFlex className="flex-1 ovf-auto">
            <CustomTable
              isLoading={isLoading}
              isPagination={{
                pageSize: 10,
                showQuickJumper: true,
                showSizeChanger: true,
                showTotal: (total, range) => (
                  <AntdFlex className="pagination-total" gap={15}>
                    <AntdTypography.Text>
                      {translator("employee.employeeRecord.showing")}
                      <AntdTypography.Text strong>{range[1]}</AntdTypography.Text>{" "}
                      {translator("employee.employeeRecord.of")} {total}
                    </AntdTypography.Text>
                  </AntdFlex>
                ),
              }}
              dataSource={educationalUnitList}
              columns={columns()}
              className="rs-org-scroll-table custom-pagination"
            />
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>
      {isModalOpen && (
        <NewCustomModal
          form={form}
          formName={formName}
          title={translator("settings.educationalUnit.modalTitle.create")}
          isOpen={isModalOpen}
          footer={null}
          closable={false}
          primaryButtonText={translator("settings.educationalUnit.modal.createButton")}
          cancelText={translator("settings.educationalUnit.modal.cancelButton")}
          handleOnCancel={handleOnCancel}
          className="rs-org-modal rs-org-modal-sm scrollable-modal"
        >
          <EducationalUnitModalBody
            form={form}
            formName={formName}
            handleOnSubmit={handleOnSubmit}
            handleCampusChange={handleCampusChange}
            campusList={campusList}
            establishmentYearList={establishmentYearOptions}
          />
        </NewCustomModal>
      )}
    </AntdFlex>
  );
};

export default EducationalUnitComponent;
