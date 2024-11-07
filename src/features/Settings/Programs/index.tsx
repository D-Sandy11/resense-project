import React from "react";
import { AntdFlex, AntdTypography } from "@/core/AntdWrappers";

import CustomTabs from "@/shared/CustomTab";
import DepartmentLevel from "./DepartmentLevel/containers";
import InstituteLevel from "./InstituteLevel/containers";

import { SETTINGS_ROUTES } from "@/utils/constants/routeConstants";
import translator from "@/i18n/translator";

const { DEPARTMENT_LEVEL, INSTITUTE_LEVEL } = SETTINGS_ROUTES;

const Programs: React.FC = () => {
  const items = [
    {
      key: DEPARTMENT_LEVEL,
      label: translator("settings.program.departmentTitle"),
      children: <DepartmentLevel />,
    },
    {
      key: INSTITUTE_LEVEL,
      label: translator("settings.program.instituteTitle"),
      children: <InstituteLevel />,
    },
  ];

  return (
    <AntdFlex vertical gap={16} className="flex-1 ovf-y">
      <AntdFlex justify="space-between" className="rs-sub-page-head">
        <AntdTypography.Title level={5} className="fw-bold">
          Programs
        </AntdTypography.Title>
      </AntdFlex>
      <AntdFlex className="flex-1 ovf-y flex-column rs-page-content">
        <CustomTabs className="rs-tab-level1 rs-tab-level-with-top-body-margin" items={items} tabLevel={2} />
        {/* <AntdFlex className="flex-column bg-light p-rel flex-1 ovf-y"> */}
        {/* </AntdFlex> */}
      </AntdFlex>
    </AntdFlex>
  );
};

export default Programs;
