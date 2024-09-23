import React from "react";

import { AntdFlex, AntdTooltip, AntdTypography } from "@/core/AntdWrappers";
import { InfoCircleOutlined } from "@/core/AntdIconsWrappers";

import StudentParentsAccessRights from "../components/StudentsParentsAccessRights";
import EmployeesUserTypesAccessRights from "../components/EmployeesUserTypesAccessRights";
import CustomTabs from "@/shared/CustomTab";

import translator from "@/i18n/translator";

import { USER_TYPES_ROUTES } from "@/utils/constants/routeConstants";
import { themeConfig } from "@/ThemeConfig";

const { Text } = AntdTypography;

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
    <AntdFlex vertical gap="small" className="rs-card bg-light flex-1 ovf-y">
      <AntdFlex gap="small" align="center" className="px-1 pt-1">
        <Text className="fw-bold">{translator("accessRights.userTypes.userTypes")}</Text>
        <AntdTooltip placement="topLeft" title={translator("accessRights.tooltip")}>
          <InfoCircleOutlined style={{ color: themeConfig.token.secondaryGrey }} />
        </AntdTooltip>
      </AntdFlex>
      <AntdFlex className="flex-1 ovf-y flex-column">
        <CustomTabs items={accessRightsTypesTabItems} />
      </AntdFlex>
    </AntdFlex>
  );
};

export default UserTypes;
