import React from "react";
import { AntdCol, AntdFlex, AntdForm, AntdInput, AntdRow, AntdTypography, Breadcrumb } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import translator from "@/i18n/translator";
import { editableCell } from "@/features/Employees/EmployeesSettings/FormFields/utils";
import { IFormFieldProps } from "@/features/Employees/EmployeesSettings/FormFields/formfields";
import { themeConfig } from "@/ThemeConfig";
import { SearchOutlined } from "@/core/AntdIconsWrappers";

const { Text } = AntdTypography;

const FormFieldComponent: React.FC<IFormFieldProps> = ({
  columns,
  form,
  count,
  onSearch,
  onValuesChange,
  setPageSize,
  pageSize,
  setCurrentPage,
  paginatedData,
  filteredDataSource,
  handleTableChange,
  searchText,
}) => {
  return (
    <AntdFlex vertical gap={20} className="flex-1 ovf-y">
      <AntdFlex justify="space-between" align="center" className="mb-0.25">
        <AntdFlex>
          <AntdTypography.Title level={5} className="fw-bold">
            {translator("employeeFormFields.title")}
          </AntdTypography.Title>
          <Breadcrumb
            className="ml-1 pt-0.25"
            style={{ fontSize: "12px" }}
            items={[
              {
                title: translator("employee.employeeRecord.parentTitle"),
              },
              {
                title: translator("employeeFormFields.settingTitle"),
              },
              {
                title: (
                  <Text className="fs-3" style={{ color: "blue" }}>
                    {translator("employeeFormFields.title")}
                  </Text>
                ),
              },
            ]}
          />
        </AntdFlex>
      </AntdFlex>

      <AntdFlex vertical gap="middle" className="rs-card bg-light flex-1 ovf-y px-1 pt-1">
        <AntdFlex vertical className="fs-2" gap="small">
          <Text className="fs-3" style={{ color: themeConfig.token.secondaryGrey }}>
            {translator("employeeFormFields.noOfForms")} -
            <Text className="fs-3 fw-bold" style={{ color: themeConfig.token.secondaryGrey }}>
              {filteredDataSource.length}
            </Text>
          </Text>
          <AntdRow>
            <AntdCol span={4}>
              <AntdInput
                className="rs-search-box fs-3 p-0.5 rs-search-box-clear"
                value={searchText}
                placeholder={translator("employeeFormFields.searchInput")}
                prefix={<SearchOutlined className="pr-0.5" style={{ color: themeConfig.token.secondaryGrey }} />}
                onChange={(e) => onSearch(e.target.value)}
                allowClear
              />
            </AntdCol>
          </AntdRow>
        </AntdFlex>

        <AntdFlex vertical className="flex-1 ovf-y">
          <AntdForm form={form} component={false} onValuesChange={onValuesChange} className="flex-1 ovf-y">
            <AntdFlex className="flex-1 ovf-y">
              <CustomTable
                className="table-bordered"
                components={{
                  body: {
                    cell: editableCell,
                  },
                }}
                isPagination={{
                  showQuickJumper: true,
                  showSizeChanger: true,
                  pageSize: pageSize,
                  onChange: (page, pageSize) => {
                    setCurrentPage(page);
                    setPageSize(pageSize);
                  },
                }}
                dataSource={filteredDataSource}
                columns={columns}
                onChange={handleTableChange}
              />
            </AntdFlex>
            <CustomAsteriskMark value={translator("employeeFormFields.notEditable")} />
            <AntdTypography.Text>
              {translator("employeeFormFields.showOutOf")}
              <AntdTypography.Text className="fw-bold">
                {paginatedData.length === 0 ? filteredDataSource.length : paginatedData.length}
              </AntdTypography.Text>
              {translator("employeeFormFields.of")} {count}
            </AntdTypography.Text>
          </AntdForm>
        </AntdFlex>
      </AntdFlex>
    </AntdFlex>
  );
};

export default FormFieldComponent;
