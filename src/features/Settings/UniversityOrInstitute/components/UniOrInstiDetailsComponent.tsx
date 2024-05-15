import React from "react";
import { AntdFlex, Typography } from "@/core/AntdWrappers";

import BasicDetailContainer from "@/features/Settings/UniversityOrInstitute/containers/BasicDetailContainer";
import BluNodeDetailContainer from "@/features/Settings/UniversityOrInstitute/containers/BluNodeDetailContainer";
import CustomTabs from "@/shared/CustomTab";

import translator from "@/i18n/translator";
import { SETTINGS_ROUTES } from "@/utils/constants/routeConstants";
const { UNI_INST_BASIC_DETAILS, UNI_INST_BLUNODE_DETAILS } = SETTINGS_ROUTES;

const { Title } = Typography;

const UniOrInstiDetailsComponent: React.FC = () => {
  const items = [
    {
      key: UNI_INST_BASIC_DETAILS,
      label: "Basic Details",
      children: <BasicDetailContainer />,
    },
    {
      key: UNI_INST_BLUNODE_DETAILS,
      label: "BluNode Details",
      children: <BluNodeDetailContainer />,
    },
  ];

  return (
    <AntdFlex vertical gap="middle" className="flex-1 ovf-y">
      <Title level={5}>{translator("settings.uniInstDetails.title")}</Title>
      <AntdFlex className="flex-1 ovf-y flex-column rs-page-content">
        <AntdFlex className="flex-column bg-light p-rel">
          <CustomTabs items={items} />
        </AntdFlex>
      </AntdFlex>
    </AntdFlex>
  );
};

export default UniOrInstiDetailsComponent;
