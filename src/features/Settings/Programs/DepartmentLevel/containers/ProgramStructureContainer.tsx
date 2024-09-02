/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { useFetchProgramStructureOptionsQuery, useFetchProgramStructureQuery } from "../../api";
import ProgramStructureModal from "../../SharedComponents/ProgramStructureModal";
import { skipToken } from "@reduxjs/toolkit/query";
import { FORM_KEYS } from "../../constants";
import { useFetchProgramStructureConstantsQuery } from "@/features/Settings/AcademicMasters/ProgramStructures/api";
import {
  ACADEMIC_EXAM_PATTERNS_CONSTANTS,
  ACADEMIC_PATTERNS_CONSTANTS,
  FINAL_EXAM_CONDUCTIONS_CONSTANTS,
  TERM_DISPLAY_PREFERENCE,
} from "@/features/Settings/constants";
import { yesOrNoSelectOptions } from "@/features/Settings/utils";
import { getLabelFromValue } from "@/utils/mapKeyWithLabels";

const { PROGRAM_STRUCTURE } = FORM_KEYS;

const ProgramStructureContainer: React.FC<any> = ({ form, isActiveStatus }) => {
  // Selected field values
  const [selectedProgramStructure, setSelectedProgramStructure] = useState<string | null>(
    form.getFieldValue(PROGRAM_STRUCTURE) || null,
  );

  //Query to fetch selected program structure data
  const { data, refetch } = useFetchProgramStructureQuery(
    selectedProgramStructure
      ? {
          uid: selectedProgramStructure,
        }
      : skipToken,
  );

  // Query to fetch system constants
  const { data: systemConstantsData } = useFetchProgramStructureConstantsQuery({
    value: [
      TERM_DISPLAY_PREFERENCE,
      ACADEMIC_PATTERNS_CONSTANTS,
      ACADEMIC_EXAM_PATTERNS_CONSTANTS,
      FINAL_EXAM_CONDUCTIONS_CONSTANTS,
    ],
  });

  // To fetch program structure options
  const { data: programStructureOption } = useFetchProgramStructureOptionsQuery({});

  const programStructureData = data?.data?.attributes;
  const programStructureOptionsList = programStructureOption?.data?.program_structure_list;

  // Handle on program structure change
  const handleOnProgramStructure = (value: string) => {
    setSelectedProgramStructure(value);
    form.setFieldValue(FORM_KEYS.PROGRAM_STRUCTURE, value);
    refetch();
  };

  //Modify class data to show it to user
  const updatedClasses = programStructureData?.ae_pattern?.map((classItem) => {
    console.log("classItem", classItem, systemConstantsData?.final_exam_conductions);

    return {
      ...classItem,
      final_exam_applicable: getLabelFromValue(classItem.final_exam_applicable, yesOrNoSelectOptions),
      final_exam_conduction: getLabelFromValue(
        classItem?.final_exam_conduction,
        systemConstantsData?.data?.final_exam_conductions,
      ),
    };
  });

  return (
    <ProgramStructureModal
      isActiveStatus={isActiveStatus}
      programStructureData={programStructureData}
      programStructureOptions={programStructureOptionsList}
      handleOnProgramStructure={handleOnProgramStructure}
      selectedProgramStructure={selectedProgramStructure}
      systemConstantsData={systemConstantsData?.data}
      classDetails={updatedClasses || []}
    />
  );
};

export default ProgramStructureContainer;
