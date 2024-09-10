import React from "react";

import { AntdCol, AntdDivider, AntdFlex, AntdForm, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import AccessRightsTable from "@/shared/AccessRightsTable/AccessRightsTable";

import translator from "@/i18n/translator";

import { IEmployeeModalBody } from "@/features/Settings/AccessRights/Employees/employee";

const { Text } = AntdTypography;

const EmployeeModalBody: React.FC<IEmployeeModalBody> = ({
  multipleEmployeesList,
  selectedRowKeys,
  getAccessRightsData,
  accessRightsData,
}) => {
  return (
    <AntdFlex vertical>
      <AntdFlex vertical>
        <AntdForm>
          {(selectedRowKeys?.length ?? 0) <= 1 ? (
            <AntdRow gutter={24}>
              <AntdCol span={8}>
                <Text type="secondary">{translator("accessRights.employees.name")}</Text>{" "}
                <AntdForm.Item>
                  <Text>{multipleEmployeesList?.employees[0].name}</Text>
                </AntdForm.Item>
              </AntdCol>
              <AntdCol span={8}>
                <Text type="secondary">{translator("accessRights.employees.number")}</Text>{" "}
                <AntdForm.Item>
                  <Text>{multipleEmployeesList?.employees[0].code}</Text>
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          ) : (
            <AntdRow gutter={120}>
              <AntdCol span={80}>
                <Text type="secondary">{translator("accessRights.employees.list")}</Text>{" "}
                <AntdForm.Item>
                  <Text>
                    {multipleEmployeesList?.employees
                      .map((employee) => `${employee.name} (${employee.code})`)
                      .join(", ")}
                  </Text>
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          )}
        </AntdForm>
        <AntdDivider className="mt-0" />
      </AntdFlex>
      {accessRightsData && (
        <AccessRightsTable
          accessRigthsData={accessRightsData}
          getAccessRightsData={getAccessRightsData}
          mode={"edit"}
        />
      )}
    </AntdFlex>
  );
};

export default EmployeeModalBody;
