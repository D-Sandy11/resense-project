import React, { useState } from "react";
import { skipToken } from "@reduxjs/toolkit/query";

import ProgramStructureModal from "../components/ProgramStructureModal";

import { useFetchProgramStructureOptionsQuery, useFetchProgramStructureQuery } from "../../api";
import { useFetchProgramStructureConstantsQuery } from "@/features/Settings/AcademicMasters/ProgramStructures/api";

import { FORM_KEYS, PROGRAM_STATUS } from "../../constants";
import {
  ACADEMIC_EXAM_PATTERNS_CONSTANTS,
  ACADEMIC_PATTERNS_CONSTANTS,
  FINAL_EXAM_CONDUCTIONS_CONSTANTS,
  TERM_DISPLAY_PREFERENCE,
} from "@/features/Settings/constants";
import { yesOrNoSelectOptions } from "@/features/Settings/utils";
import { getLabelFromValue } from "@/utils/mapKeyWithLabels";

const { PROGRAM_STRUCTURE, FY_ACADEMICS_APPLICABLE, IS_MAP_TO_BOS_PROGRAM, BOS_PROGRAM } = FORM_KEYS;

interface IProgramStructureContainer {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  form: any;
  status: string | undefined;
  isViewMode: boolean;
}
const ProgramStructureContainer: React.FC<IProgramStructureContainer> = ({ form, status, isViewMode }) => {
  const isActiveStatus = status === PROGRAM_STATUS.ACTIVE;
  const isInactiveStatus = status === PROGRAM_STATUS.CLOSED;

  const isMappedWithBosProgram =
    form.getFieldValue(IS_MAP_TO_BOS_PROGRAM) == true && form.getFieldValue(BOS_PROGRAM) !== "";

  console.log("ak isMappedWithBosProgram", isMappedWithBosProgram);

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
  const { data: programStructureOption } = useFetchProgramStructureOptionsQuery(
    form.getFieldValue(FY_ACADEMICS_APPLICABLE) !== null && form.getFieldValue(FY_ACADEMICS_APPLICABLE) == true
      ? { with_ay_wise_placement_of_terms: "y", with_class_durations_one: "y", type: "f" }
      : { type: "f" },
  );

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
    return {
      ...classItem,
      final_exam_applicable: getLabelFromValue(classItem.final_exam_applicable ?? "", yesOrNoSelectOptions),
      final_exam_conduction: getLabelFromValue(
        classItem?.final_exam_conduction ?? "",
        systemConstantsData?.data?.final_exam_conductions,
      ),
    };
  });

  return (
    <ProgramStructureModal
      programStructureData={programStructureData}
      programStructureOptions={programStructureOptionsList}
      handleOnProgramStructure={handleOnProgramStructure}
      selectedProgramStructure={selectedProgramStructure}
      systemConstantsData={systemConstantsData?.data}
      classDetails={updatedClasses || []}
      isViewMode={isViewMode}
      isEditMode={isActiveStatus || isInactiveStatus}
      isMappedWithBosProgram={isMappedWithBosProgram}
    />
  );
};

export default ProgramStructureContainer;
