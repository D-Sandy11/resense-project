import React from "react";

import { AntdFlex, AntdTooltip, AntdTypography } from "@/core/AntdWrappers";
import { InfoCircleOutlined } from "@/core/AntdIconsWrappers";

import UserTypes from "./UserTypes/containers";
import Positions from "./Positions/containers";
import Employees from "./Employees/containers";
import CustomTabs from "@/shared/CustomTab";

import translator from "@/i18n/translator";

import { ACCESS_RIGHTS_ROUTES } from "@/utils/constants/routeConstants";
import { themeConfig } from "@/ThemeConfig";

const { Title } = AntdTypography;

const { USER_TYPES: USER_TYPES_ROUTE, POSITIONS: POSITIONS_ROUTE, EMPLOYEES: EMPLOYEES_ROUTE } = ACCESS_RIGHTS_ROUTES;

const AccessRights: React.FC = () => {
  const accessRightsTypesTabItems = [
    {
      key: USER_TYPES_ROUTE,
      label: translator("accessRights.userTypes.userTypes"),
      children: <UserTypes />,
    },
    {
      key: POSITIONS_ROUTE,
      label: translator("accessRights.positions.positions"),
      children: <Positions />,
    },
    {
      key: EMPLOYEES_ROUTE,
      label: translator("accessRights.employees.employees"),
      children: <Employees />,
    },
  ];

  return (
    <AntdFlex vertical gap={16} className="flex-1 ovf-y">
      <AntdFlex justify="space-between" className="rs-sub-page-head">
        <AntdFlex gap="small" align="center">
          <Title level={5} className="fw-bold">
            {translator("accessRights.accessRights")}
          </Title>
          <AntdTooltip placement="topLeft" title={translator("accessRights.tooltip")}>
            <InfoCircleOutlined style={{ color: themeConfig.token.secondaryGrey }} />
          </AntdTooltip>
        </AntdFlex>
      </AntdFlex>
      <AntdFlex className="flex-1 ovf-y flex-column">
        <AntdFlex className="rs-card rs-tab-card p-rel flex-column bg-light mh100 ovf-y" gap="14px">
          <CustomTabs items={accessRightsTypesTabItems} />
        </AntdFlex>
      </AntdFlex>
    </AntdFlex>
  );
};

export default AccessRights;
