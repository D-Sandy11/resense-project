import React from "react";

import BoardOfStudy from "@/features/Settings/BoardOfStudies/BoardOfStudy/containers/index";

import CustomTabs from "@/shared/CustomTab";
import { AntdFlex, Typography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

import { SETTINGS_ROUTES } from "@/utils/constants/routeConstants";
import BOS_PROGRAM_MODULE from "@/features/Settings/BoardOfStudies/BosProgram/container";
// We are reusing Program Department Level module here, by handling conditions.
//import BOS_PROGRAM_MODULE from "@/features/Settings/Programs/DepartmentLevel/containers";

const { BOS, BOS_PROGRAM } = SETTINGS_ROUTES;
const { Title } = Typography;

const BoardOfStudies: React.FC = () => {
  const items = [
    {
      key: BOS,
      label: translator("settings.boardOfStudies.bos"),
      children: <BoardOfStudy />,
    },
    {
      key: BOS_PROGRAM,
      label: translator("settings.boardOfStudies.bosProgram"),
      children: <BOS_PROGRAM_MODULE />,
    },
  ];

  return (
    <AntdFlex vertical gap={16} className="flex-1 ovf-y">
      <AntdFlex justify="space-between" className="rs-sub-page-head">
        <Title level={5} className="fw-bold">
          {translator("settings.boardOfStudies.title")}
        </Title>
      </AntdFlex>
      <AntdFlex className="rs-page-content flex-1 ovf-y flex-column">
        <AntdFlex className="flex-column p-rel mh100 ovf-y">
          <CustomTabs items={items} className="rs-tab-level1 rs-tab-level-with-top-body-margin" tabLevel={2} />
        </AntdFlex>
      </AntdFlex>
    </AntdFlex>
  );
};

export default BoardOfStudies;
