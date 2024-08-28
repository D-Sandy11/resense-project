/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useContext, useState } from "react";
import { useFetchProgramStructureOptionsQuery, useFetchProgramStructureQuery } from "../../api";
import ProgramStructureModal from "../../SharedComponents/ProgramStructureModal";
import { skipToken } from "@reduxjs/toolkit/query";
import { FORM_KEYS } from "../../constants";
import { APIContext } from ".";

const { PROGRAM_STRUCTURE } = FORM_KEYS;

const ProgramStructureContainer: React.FC<any> = ({ form }) => {
  //TODO: remove if not necessary
  const apiData = useContext(APIContext);
  console.log("step 2", apiData);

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

  const { data: programStructureOption } = useFetchProgramStructureOptionsQuery({});

  const programStructureData = data?.data?.attributes;
  const programStructureOptionsList = programStructureOption?.data?.program_structure_list;

  const handleOnProgramStructure = (value: string) => {
    setSelectedProgramStructure(value);
    form.setFieldValue(FORM_KEYS.PROGRAM_STRUCTURE, value);
    refetch();
  };

  return (
    <ProgramStructureModal
      form={form}
      programStructureData={programStructureData}
      programStructureOptions={programStructureOptionsList}
      handleOnProgramStructure={handleOnProgramStructure}
      selectedProgramStructure={selectedProgramStructure}
    />
  );
};

export default ProgramStructureContainer;
