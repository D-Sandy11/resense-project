import React, { useState } from "react";
import { TabsProps } from "antd";

import { AntdFlex, AntdTabs, AntdTypography } from "@/core/AntdWrappers";
import BasicDetailContainer from "@/features/Settings/UniversityOrInstitute/containers/BasicDetailContainer";
import BluNodeDetailContainer from "@/features/Settings/UniversityOrInstitute/containers/BluNodeDetailContainer";
import translator from "@/i18n/translator";

import { ROUTES, SETTINGS_ROUTES } from "@/utils/constants/routeConstants";

const { SETTINGS } = ROUTES;
const { UNI_INSTITUTE_DETAILS, UNI_INST_BASIC_DETAILS, UNI_INST_BLUNODE_DETAILS } = SETTINGS_ROUTES;

const UniOrInstiDetailsComponent: React.FC = () => {
  const [activeKey, setActiveKey] = useState<string>(SETTINGS + UNI_INSTITUTE_DETAILS + UNI_INST_BASIC_DETAILS);

  const handleTabChange = (key: string) => {
    setActiveKey(key);
  };

  const items: TabsProps["items"] = [
    {
      key: SETTINGS + UNI_INSTITUTE_DETAILS + UNI_INST_BASIC_DETAILS,
      label: "Basic Details",
      children: <BasicDetailContainer />,
    },
    {
      key: SETTINGS + UNI_INSTITUTE_DETAILS + UNI_INST_BLUNODE_DETAILS,
      label: "BluNode Details",
      children: <BluNodeDetailContainer />,
    },
  ];

  return (
    <AntdFlex vertical gap="middle">
      <AntdTypography.Title level={4}>{translator("settings.uniInstDetails.title")}</AntdTypography.Title>
      <AntdTabs activeKey={activeKey} items={items} onChange={handleTabChange}></AntdTabs>
    </AntdFlex>
  );
};

export default UniOrInstiDetailsComponent;
