import React from "react";

import { AntdCol, AntdFlex, AntdForm, AntdInput, AntdRow, AntdTypography, Typography } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import translator from "@/i18n/translator";
import { editableCell } from "@/features/Employees/EmployeesSettings/FormFields/utils";

import { IFormFieldProps } from "@/features/Employees/EmployeesSettings/FormFields/formfields";
import { themeConfig } from "@/ThemeConfig";

const { Search } = AntdInput;
const { Text } = Typography;

const FormFieldComponent: React.FC<IFormFieldProps> = ({
  dataSource,
  columns,
  form,
  count,
  onSearch,
  filteredData,
  searchText,
}) => {
  return (
    <AntdFlex vertical gap={20} className="flex-1 ovf-y p-1.5">
      <AntdFlex justify="space-between" align="center" className="mb-0.25">
        <AntdTypography.Title level={5} className="fw-bold">
          {translator("employeeFormFields.title")}
        </AntdTypography.Title>
      </AntdFlex>
      <AntdFlex vertical className="fs-2" gap="small">
        <Text className="fs-3" style={{ color: themeConfig.token.secondaryGrey }}>
          {translator("employeeFormFields.noOfForms")} -{" "}
          <Text className="fs-3 fw-bold" style={{ color: themeConfig.token.secondaryGrey }}>
            {count}
          </Text>
        </Text>
        <AntdRow>
          <AntdCol span={4}>
            <Search
              className="rs-search-box"
              placeholder={translator("employeeFormFields.searchInput")}
              onChange={(e) => onSearch(e.target.value)}
            />
          </AntdCol>
        </AntdRow>
      </AntdFlex>

      <AntdFlex vertical className="flex-1 ovf-y">
        <AntdForm form={form} component={false} className="flex-1 ovf-y">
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
                pageSize: 10,
              }}
              dataSource={searchText ? filteredData : dataSource}
              columns={columns}
            />
          </AntdFlex>
          <CustomAsteriskMark value={translator("employeeFormFields.notEditable")} />
          <AntdTypography.Text>
            {translator("employeeFormFields.showOutOf")} {count}
          </AntdTypography.Text>
        </AntdForm>
      </AntdFlex>
    </AntdFlex>
  );
};

export default FormFieldComponent;
