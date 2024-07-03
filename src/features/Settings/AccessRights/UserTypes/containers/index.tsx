import React from "react";

import { AntdFlex, AntdTooltip, AntdTypography } from "@/core/AntdWrappers";
import { InfoCircleOutlined } from "@/core/AntdIconsWrappers";

import StudentParentsAccessRights from "../components/StudentsParentsAccessRights";
import EmployeesUserTypesAccessRights from "../components/EmployeesUserTypesAccessRights";
import CustomTabs from "@/shared/CustomTab";

import translator from "@/i18n/translator";

import { USER_TYPES_ROUTES } from "@/utils/constants/routeConstants";

const { Title } = AntdTypography;

const { STUDENTS: STUDENTS_ROUTE, PARENTS: PARENTS_ROUTE, EMPLOYEES_USER_TYPE: EMPLOYEES_ROUTE } = USER_TYPES_ROUTES;

const UserTypes: React.FC = () => {
  const accessRightsTypesTabItems = [
    {
      key: STUDENTS_ROUTE,
      label: translator("accessRights.userTypes.students"),
      children: <StudentParentsAccessRights />,
    },
    {
      key: PARENTS_ROUTE,
      label: translator("accessRights.userTypes.parents"),
      children: <StudentParentsAccessRights />,
    },
    {
      key: EMPLOYEES_ROUTE,
      label: translator("accessRights.userTypes.employees"),
      children: <EmployeesUserTypesAccessRights />,
    },
  ];

  return (
    <AntdFlex vertical gap={16} className="flex-1 ovf-y mt-2">
      <AntdFlex justify="space-between" className="rs-sub-page-head">
        <AntdFlex gap="small" align="center">
          <Title level={5} className="fw-bold  ml-2">
            {translator("accessRights.userTypes.userTypes")}
          </Title>
          <AntdTooltip placement="topLeft" title={translator("accessRights.tooltip")}>
            <InfoCircleOutlined />
          </AntdTooltip>
        </AntdFlex>
      </AntdFlex>
      <AntdFlex className="flex-1 ovf-y flex-column rs-page-content">
        <AntdFlex className="flex-column bg-light p-rel">
          <CustomTabs items={accessRightsTypesTabItems} />
        </AntdFlex>
      </AntdFlex>
    </AntdFlex>
  );
};

export default UserTypes;
