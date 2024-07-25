import React from "react";

import CustomTabs from "@/shared/CustomTab";

import { AntdFlex, AntdTypography } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

import { ACADEMICS_ROUTES } from "@/utils/constants/routeConstants";
import CourseCatgoriesContainer from "./CourseCategory/containers";

const { COURSE_CATEGORY } = ACADEMICS_ROUTES;

const CourseMaster: React.FC = () => {
  const items = [
    {
      key: COURSE_CATEGORY,
      label: "Course Category",
      children: <CourseCatgoriesContainer />,
    },
  ];

  return (
    <AntdFlex vertical gap={20} className="flex-1 ovf-y p-1.5">
      <AntdFlex justify="space-between" align="center">
        <AntdTypography.Title level={5} className="fw-bold">
          {translator("courseMaster.title")}
        </AntdTypography.Title>
      </AntdFlex>
      <AntdFlex className="flex-1 ovf-y flex-column rs-page-content">
        <AntdFlex className="rs-card flex-column bg-light p-rel mh100 ovf-y">
          <CustomTabs items={items} />
        </AntdFlex>
      </AntdFlex>
    </AntdFlex>
  );
};

export default CourseMaster;
