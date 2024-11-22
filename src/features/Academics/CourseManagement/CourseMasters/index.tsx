import React from "react";

import CourseCatgoriesContainer from "@/features/Academics/CourseManagement/CourseMasters/CourseCategory/containers/index";
import ElectiveSpecializationContainer from "@/features/Academics/CourseManagement/CourseMasters/ElectiveSpecialization/containers/index";
import FinalResultToolTypeContainer from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/containers/index";

import { AntdFlex, AntdTypography, Breadcrumb } from "@/core/AntdWrappers";
import CustomTabs from "@/shared/CustomTab";
import translator from "@/i18n/translator";

import { ACADEMICS_ROUTES } from "@/utils/constants/routeConstants";

const { COURSE_CATEGORY, ELECTIVE_SPECIALIZATION, FINAL_RESULT_TOOL_TYPE } = ACADEMICS_ROUTES;

const CourseMaster: React.FC = () => {
  const items = [
    {
      key: COURSE_CATEGORY,
      label: translator("courseMaster.category.title"),
      children: <CourseCatgoriesContainer />,
    },
    {
      key: ELECTIVE_SPECIALIZATION,
      label: translator("courseMaster.elective_specialization.title"),
      children: <ElectiveSpecializationContainer />,
    },
    {
      key: FINAL_RESULT_TOOL_TYPE,
      label: translator("courseMaster.result_tool_type.title"),
      children: <FinalResultToolTypeContainer />,
    },
  ];

  return (
    <AntdFlex vertical className="flex-1 ovf-y">
      <AntdFlex className="px-1 pt-1">
        <AntdTypography.Title level={5} className="fw-bold">
          {translator("courseMaster.title")}
        </AntdTypography.Title>

        <Breadcrumb
          className="ml-0.5 pt-0.25"
          style={{ fontSize: "12px" }}
          items={[
            {
              title: translator("courseMaster.parent"),
            },
            {
              title: translator("courseMaster.courseManagment"),
            },
            {
              title: <span style={{ color: "blue" }}>{translator("courseMaster.title")}</span>,
            },
          ]}
        />
      </AntdFlex>
      <AntdFlex className="rs-page-content flex-1 ovf-y flex-column">
        <AntdFlex vertical className="flex-1 ovf-y my-0.5 px-0.375 px-1">
          <CustomTabs items={items} className="rs-tab-level1 rs-tab-level-with-top-body-margin" />
        </AntdFlex>
      </AntdFlex>
    </AntdFlex>
  );
};

export default CourseMaster;
