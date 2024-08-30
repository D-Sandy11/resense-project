import { AntdFlex, AntdInput, AntdTypography } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import React from "react";
import { employeesColumns } from "../utils";
import translator from "@/i18n/translator";
import { SearchOutlined } from "@/core/AntdIconsWrappers";
import { themeConfig } from "@/ThemeConfig";

const { Text } = AntdTypography;

const EmployeesComponent: React.FC = ({ employeesList, employeeCount, handleOnSearch }) => {
  console.log("employeeList", employeesList);
  return (
    <>
      <AntdFlex vertical gap="small" className="rs-card bg-light flex-1 ovf-y">
        <AntdFlex gap="small" align="center" className="p-1">
          <Text className="fs-5 fw-bold">Employees</Text>
          {/* <AntdButton>Multiple Employees Api Call</AntdButton> */}
        </AntdFlex>
        <AntdFlex>
          <AntdInput
            className="rs-search-box fs-2 py-0.5 rs-search-box-clear"
            placeholder={translator("employee.employeeRecord.searchEmployeePlaceholder")}
            prefix={<SearchOutlined style={{ color: themeConfig.token.secondaryGrey }} />}
            onChange={(e) => handleOnSearch(e.target.value)}
            allowClear
          />
        </AntdFlex>
      </AntdFlex>

      <AntdFlex className="flex-1 ovf-auto">
        <CustomTable
          scroll={{ x: true, y: "true" }}
          // rowSelection={{ selectedRowKeys, onChange: onSelectChange }}
          isPagination={{
            showQuickJumper: true,
            // pageSize: pageSize,
            total: employeeCount?.total_employees,
            showSizeChanger: true,
          }}
          // dataSource={employeesList.map((item) => ({ ...item, key: item.id }))}
          dataSource={employeesList}
          columns={employeesColumns()}
          // isLoading={isLoading}
          // onChange={handleTableChange}
          // className="rs-org-scroll-table"
        />
      </AntdFlex>
    </>
  );
};

export default EmployeesComponent;
