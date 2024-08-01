import React from "react";

import CustomTabs from "@/shared/CustomTab";

import { AntdFlex, AntdTypography } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

import { ACADEMICS_ROUTES } from "@/utils/constants/routeConstants";
import CourseCatgoriesContainer from "@/features/Academics/CourseManagement/CourseMasters/CourseCategory/containers/index";
import ElectiveSpecializationContainer from "@/features/Academics/CourseManagement/CourseMasters/ElectiveSpecialization/containers/index";
import FinalResultToolTypeContainer from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/containers/index";

const { COURSE_CATEGORY, ELECTIVE_SPECIALIZATION, FINAL_RESULT_TOOL_TYPE } = ACADEMICS_ROUTES;

const CourseMaster: React.FC = () => {
  const items = [
    {
      key: COURSE_CATEGORY,
      label: "Course Categories",
      children: <CourseCatgoriesContainer />,
    },
    {
      key: ELECTIVE_SPECIALIZATION,
      label: "Elective Specializations",
      children: <ElectiveSpecializationContainer />,
    },
    {
      key: FINAL_RESULT_TOOL_TYPE,
      label: "Final Result Tool Types",
      children: <FinalResultToolTypeContainer />,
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
