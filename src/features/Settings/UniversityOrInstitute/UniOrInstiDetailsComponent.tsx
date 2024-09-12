import React from "react";

import { AntdFlex, Typography } from "@/core/AntdWrappers";

import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

import BasicDetailContainer from "@/features/Settings/UniversityOrInstitute/BasicDetails/containers";
import BluNodeDetailContainer from "@/features/Settings/UniversityOrInstitute/BluNodeDetails/containers";
import CustomTabs from "@/shared/CustomTab";

import translator from "@/i18n/translator";
import { SETTINGS_ROUTES } from "@/utils/constants/routeConstants";
import { UNIVERSITY } from "@/features/Settings/constants";

import { IOrgnizationItem } from "@/features/Settings/UniversityOrInstitute/universityOrInstitute";

const { UNI_INST_BASIC_DETAILS, UNI_INST_BLUNODE_DETAILS } = SETTINGS_ROUTES;

const { Title } = Typography;

interface IUniOrInstiDetailsComponentProps {
  organisationDetails: IOrgnizationItem;
}

const UniOrInstiDetailsComponent: React.FC<IUniOrInstiDetailsComponentProps> = ({ organisationDetails }) => {
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  const items = [
    {
      key: UNI_INST_BASIC_DETAILS,
      label: translator("settings.uniInstDetails.basicDetails"),
      children: <BasicDetailContainer organisationDetails={organisationDetails} />,
    },
    {
      key: UNI_INST_BLUNODE_DETAILS,
      label: translator("settings.uniInstDetails.bluNodeDetails"),
      children: <BluNodeDetailContainer organisationDetails={organisationDetails} />,
    },
  ];

  return (
    <AntdFlex vertical gap={16} className="flex-1 ovf-y">
      <AntdFlex justify="space-between" className="rs-sub-page-head">
        <Title level={5} className="fw-bold">
          {attributes.organisation_type == UNIVERSITY
            ? translator("settings.uniInstDetails.universityTitle")
            : translator("settings.uniInstDetails.instituteTitle")}
        </Title>
      </AntdFlex>
      <AntdFlex className="flex-1 ovf-y flex-column rs-page-content">
        <AntdFlex className="flex-column p-rel flex-1 ovf-y">
          <CustomTabs items={items} className="rs-tab-level1 rs-tab-level-with-top-body-margin" />
        </AntdFlex>
      </AntdFlex>
    </AntdFlex>
  );
};

export default UniOrInstiDetailsComponent;
