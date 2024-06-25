import React from "react";
import { AntdFlex, Typography } from "@/core/AntdWrappers";

import BasicDetailContainer from "@/features/Settings/UniversityOrInstitute/BasicDetails/containers";
import BluNodeDetailContainer from "@/features/Settings/UniversityOrInstitute/BluNodeDetails/containers";
import CustomTabs from "@/shared/CustomTab";

import translator from "@/i18n/translator";
import { SETTINGS_ROUTES } from "@/utils/constants/routeConstants";
import { IOrgnizationItem } from "@/features/Settings/UniversityOrInstitute/universityOrInstitute";
const { UNI_INST_BASIC_DETAILS, UNI_INST_BLUNODE_DETAILS } = SETTINGS_ROUTES;

const { Title } = Typography;

interface IUniOrInstiDetailsComponentProps {
  organisationDetails: IOrgnizationItem;
}

const UniOrInstiDetailsComponent: React.FC<IUniOrInstiDetailsComponentProps> = ({ organisationDetails }) => {
  const items = [
    {
      key: UNI_INST_BASIC_DETAILS,
      label: "Basic Details",
      children: <BasicDetailContainer organisationDetails={organisationDetails} />,
    },
    {
      key: UNI_INST_BLUNODE_DETAILS,
      label: "BluNode Details",
      children: <BluNodeDetailContainer organisationDetails={organisationDetails} />,
    },
  ];

  return (
    <AntdFlex vertical gap={16} className="flex-1 ovf-y">
      <AntdFlex justify="space-between" className="rs-sub-page-head">
        <Title level={5} className="fw-bold">
          {translator("settings.uniInstDetails.title")}
        </Title>
      </AntdFlex>
      <AntdFlex className="flex-1 ovf-y flex-column rs-page-content">
        <AntdFlex className="flex-column bg-light p-rel flex-1 ovf-y">
          <CustomTabs items={items} />
        </AntdFlex>
      </AntdFlex>
    </AntdFlex>
  );
};

export default UniOrInstiDetailsComponent;
