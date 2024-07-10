import React from "react";

import { AntdCol, AntdForm, AntdInput, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import translator from "@/i18n/translator";
import { editableCell } from "@/features/Employees/EmployeesSettings/FormFields/utils";

import { IFormFieldProps } from "@/features/Employees/EmployeesSettings/FormFields/formfields";

const { Search } = AntdInput;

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
    <AntdRow>
      <AntdCol span={24}>
        <AntdTypography.Title level={4}>{translator("employeeFormFields.title")}</AntdTypography.Title>
      </AntdCol>
      <AntdCol span={24}>
        {translator("employeeFormFields.noOfForms")}:{searchText ? filteredData.length : count}
      </AntdCol>
      <AntdCol span={6}>
        <Search placeholder={translator("employeeFormFields.searchInput")} onChange={(e) => onSearch(e.target.value)} />
      </AntdCol>
      <AntdCol span={24}>
        <AntdForm form={form} component={false}>
          <CustomTable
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
          <AntdTypography.Text>
            {translator("employeeFormFields.showOutOf")} {count}
          </AntdTypography.Text>
        </AntdForm>
        <CustomAsteriskMark value={translator("employeeFormFields.notEditable")} />
      </AntdCol>
    </AntdRow>
  );
};

export default FormFieldComponent;
