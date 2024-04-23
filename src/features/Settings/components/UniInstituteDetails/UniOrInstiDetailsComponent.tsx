import React, { useState } from "react";
import { TabsProps } from "antd";

import { AntdTabs } from "@/core/AntdWrappers";

import { ROUTES, SETTINGS_ROUTES } from "@/utils/constants/routeConstants";
import BasicDetailContainer from "../../containers/UniOrInstiDetails/BasicDetailContainer";
import BluNodeDetailContainer from "../../containers/UniOrInstiDetails/BluNodeDetailContainer";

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

  return <AntdTabs activeKey={activeKey} items={items} onChange={handleTabChange}></AntdTabs>;
};

export default UniOrInstiDetailsComponent;
