import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AntdTabs, AntdFlex } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

import { ROUTES, SETTINGS_ROUTES } from "@/utils/constants/routeConstants";

const { SETTINGS } = ROUTES;
const { UNI_INSTITUTE_DETAILS, UNI_INST_BASIC_DETAILS, UNI_INST_BLUNODE_DETAILS } = SETTINGS_ROUTES;

const tabsContent = [
  {
    key: UNI_INSTITUTE_DETAILS + UNI_INST_BASIC_DETAILS,
    label: "basicDetails",
  },
  {
    key: UNI_INSTITUTE_DETAILS + UNI_INST_BLUNODE_DETAILS,
    label: "bluNodeDetails",
  },
];

const TabPanel: React.FC = () => {
  const [activeKey, setActiveKey] = useState<string>("1");

  const handleTabChange = (key: string) => {
    setActiveKey(key);
  };

  return (
    <AntdFlex justify="flex-start">
      <AntdTabs activeKey={activeKey} className="custom-tabs" onChange={handleTabChange}>
        {tabsContent.map((tab) => (
          <AntdTabs.TabPane
            key={SETTINGS + tab.key}
            tab={<Link to={SETTINGS + tab.key}>{translator(`settings.uniInstDetails.${tab.label}`)}</Link>}
          />
        ))}
      </AntdTabs>
    </AntdFlex>
  );
};

export default TabPanel;
