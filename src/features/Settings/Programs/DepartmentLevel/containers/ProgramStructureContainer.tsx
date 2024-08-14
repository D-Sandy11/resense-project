/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { useFetchProgramStructureOptionsQuery, useFetchProgramStructureQuery } from "../../api";
import ProgramStructureModal from "../../SharedComponents/ProgramStructureModal";
import { skipToken } from "@reduxjs/toolkit/query";

const ProgramStructureContainer: React.FC<any> = ({ form }) => {
  const [selectedProgramStructure, setSelectedProgramStructure] = useState<string | null>(null);
  //Query to fetch selected program structure data
  const { data, refetch } = useFetchProgramStructureQuery(
    selectedProgramStructure
      ? {
          uid: selectedProgramStructure,
        }
      : skipToken,
  );

  const { data: programStructureOption } = useFetchProgramStructureOptionsQuery({});

  const programStructureData = data?.data?.attributes;
  const programStructureOptionsList = programStructureOption?.data?.program_structure_list;

  const handleOnProgramStructure = (value: string) => {
    setSelectedProgramStructure(value);
    refetch();
  };

  return (
    <ProgramStructureModal
      form={form}
      programStructureData={programStructureData}
      programStructureOptions={programStructureOptionsList}
      handleOnProgramStructure={handleOnProgramStructure}
    />
  );
};

export default ProgramStructureContainer;
