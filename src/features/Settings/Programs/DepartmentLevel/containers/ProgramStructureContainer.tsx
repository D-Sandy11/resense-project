/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { useFetchProgramStructureOptionsQuery, useFetchProgramStructureQuery } from "../../api";
import ProgramStructureModal from "../../SharedComponents/ProgramStructureModal";
import { skipToken } from "@reduxjs/toolkit/query";
import { FORM_KEYS } from "../../constants";
import { useFetchProgramStructureConstantsQuery } from "@/features/Settings/AcademicMasters/ProgramStructures/api";
import { TERM_DISPLAY_PREFERENCE } from "@/features/Settings/constants";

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
    value: [TERM_DISPLAY_PREFERENCE],
  });

  // To fetch program structure options
  const { data: programStructureOption } = useFetchProgramStructureOptionsQuery({});

  const programStructureData = data?.data?.attributes;
  const programStructureOptionsList = programStructureOption?.data?.program_structure_list;
  const termDisplayPreferenceOptions = systemConstantsData?.data?.term_display_pref;

  // Handle on program structure change
  const handleOnProgramStructure = (value: string) => {
    setSelectedProgramStructure(value);
    form.setFieldValue(FORM_KEYS.PROGRAM_STRUCTURE, value);
    refetch();
  };

  return (
    <ProgramStructureModal
      isActiveStatus={isActiveStatus}
      programStructureData={programStructureData}
      programStructureOptions={programStructureOptionsList}
      handleOnProgramStructure={handleOnProgramStructure}
      selectedProgramStructure={selectedProgramStructure}
      termDisplayPreferenceOptions={termDisplayPreferenceOptions}
    />
  );
};

export default ProgramStructureContainer;
