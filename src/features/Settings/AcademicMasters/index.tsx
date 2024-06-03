import React from "react";

import FacultyOfStudy from "@/features/Settings/AcademicMasters/FacultyOfStudy/containers";
import ProgramStructures from "@/features/Settings/AcademicMasters/ProgramStructure/containers";
import ProgramAdditonalRequirement from "./ProgramAdditionalRequirement/containers";

import CustomTabs from "@/shared/CustomTab";

import { AntdFlex, Typography } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

import { SETTINGS_ROUTES } from "@/utils/constants/routeConstants";

const { FACULTY_OF_STUDY, PROGRAM_STRUCTURE, PROGRAM_ADDITIONAL_REQUIREMENT } = SETTINGS_ROUTES;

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
      disabled: true,
    },
    {
      key: PROGRAM_ADDITIONAL_REQUIREMENT,
      label: translator("settings.academicMasters.additionalPrograms.title"),
      children: <ProgramAdditonalRequirement />,
    },
  ];

  return (
    <AntdFlex vertical gap="middle">
      <Title level={4}>{translator("settings.academicMasters.title")}</Title>
      <CustomTabs items={items} />
    </AntdFlex>
  );
};

export default AcademicMasters;
