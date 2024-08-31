import { AntdCol, AntdDivider, AntdFlex, AntdForm, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import AccessRightsTable from "@/shared/AccessRightsTable/AccessRightsTable";
import React from "react";

const EmployeeModalBody: React.FC = ({ multipleEmployeesList, selectedRowKeys, getAccessRightsData }) => {
  return (
    <AntdFlex vertical>
      <AntdFlex vertical>
        <AntdForm>
          {selectedRowKeys.length === 1 ? (
            <AntdRow gutter={24}>
              <AntdCol span={8}>
                <AntdTypography.Text>Employees Name</AntdTypography.Text>
                <AntdForm.Item>
                  <AntdTypography.Text>{multipleEmployeesList?.employees[0].name}</AntdTypography.Text>
                </AntdForm.Item>
              </AntdCol>
              <AntdCol span={8}>
                <AntdTypography.Text>Employees No.</AntdTypography.Text>
                <AntdForm.Item>
                  <AntdTypography.Text>{multipleEmployeesList?.employees[0].code}</AntdTypography.Text>
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          ) : (
            <AntdRow gutter={120}>
              <AntdCol span={80}>
                <AntdTypography.Text>Employees List</AntdTypography.Text>
                <AntdForm.Item>
                  <AntdTypography.Text>
                    {multipleEmployeesList?.employees
                      .map((employee) => `${employee.name} (${employee.code})`)
                      .join(", ")}
                  </AntdTypography.Text>
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          )}
        </AntdForm>
        <AntdDivider className="mt-0" />
      </AntdFlex>
      <AccessRightsTable accessRigthsData={""} getAccessRightsData={getAccessRightsData} mode={"edit"} />
    </AntdFlex>
  );
};

export default EmployeeModalBody;
