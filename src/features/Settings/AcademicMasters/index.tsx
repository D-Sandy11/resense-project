import React from "react";

import FacultyOfStudy from "@/features/Settings/AcademicMasters/FacultyOfStudy/containers";
import ProgramStructures from "@/features/Settings/AcademicMasters/ProgramStructures/containers";
import ProgramAdditonalRequirement from "./ProgramAdditionalRequirement/containers";

import CustomTabs from "@/shared/CustomTab";

import { AntdFlex, Typography } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

import { SETTINGS_ROUTES } from "@/utils/constants/routeConstants";
import MinorQualificationTitles from "@/features/Settings/AcademicMasters/MinorQualificationTitles/container";

const { FACULTY_OF_STUDY, PROGRAM_STRUCTURE, PROGRAM_ADDITIONAL_REQUIREMENT, MINOR_QUALIFICATION_TITLES } =
  SETTINGS_ROUTES;

const { Title } = Typography;

const AcademicMasters: React.FC = () => {
  const items = [
    {
      key: FACULTY_OF_STUDY,
      label: translator("settings.academicMasters.facultyOfStudy.title"),
      children: <FacultyOfStudy />,
    },
    {
      key: PROGRAM_STRUCTURE,
      label: translator("settings.academicMasters.programStructure.title"),
      children: <ProgramStructures />,
    },
    {
      key: PROGRAM_ADDITIONAL_REQUIREMENT,
      label: translator("settings.academicMasters.additionalPrograms.title"),
      children: <ProgramAdditonalRequirement />,
    },
    {
      key: MINOR_QUALIFICATION_TITLES,
      label: translator("settings.academicMasters.minorQualTitle.title"),
      children: <MinorQualificationTitles />,
    },
  ];

  return (
    <AntdFlex vertical gap={16} className="flex-1 ovf-y">
      <AntdFlex justify="space-between" className="rs-sub-page-head">
        <Title level={5} className="fw-bold">
          {translator("settings.academicMasters.title")}
        </Title>
      </AntdFlex>
      <AntdFlex className="rs-page-content flex-1 ovf-y flex-column">
        <AntdFlex className="flex-column p-rel mh100 ovf-y">
          <CustomTabs items={items} className="rs-tab-level1" />
        </AntdFlex>
      </AntdFlex>
    </AntdFlex>
  );
};

export default AcademicMasters;
