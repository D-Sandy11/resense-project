import React, { useEffect, useRef, useState } from "react";

import BatchSchemeMappingComponent from "@/features/Academics/ProgramManagement/BatchSchemeMapping/component";

import { useFetchEduLevelsQuery } from "@/features/Academics/EvaluationTools/Tools/api";
import {
  useFetchBatchSchemeMappingQuery,
  useFetchProgramListBatchSchemeQuery,
} from "@/features/Academics/ProgramManagement/BatchSchemeMapping/api";
import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

import { B_UG, C_PG, UG_PG } from "@/features/Academics/EvaluationTools/Tools/constants";
import { UNIVERSITY } from "@/features/Settings/constants";
import { IValueLabel } from "@/features/Academics/ProgramManagement/BatchSchemeMapping/BatchSchemeMapping";

const BatchSchemeMappingContainer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [selectedEduLevel, setSelectedEduLevel] = useState<string>("");
  const [selectedEduLevelLabel, setSelectedEduLevelLabel] = useState<string>("");
  const [selectedProgram, setSelectedProgram] = useState<string>("");

  // use to fetch the organisation type
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  const orgType = attributes.organisation_type;

  // All Queries
  const { data: allEduLevels, isFetching: isEduLevelsFetching } = useFetchEduLevelsQuery();

  const { data: programListData } = useFetchProgramListBatchSchemeQuery(
    {
      edu_level: selectedEduLevel,
    },
    {
      skip: !selectedEduLevel,
    },
  );

  const { data: batchSchemeMappingData } = useFetchBatchSchemeMappingQuery(
    {
      edu_level: selectedEduLevel,
      program_uid: selectedProgram,
    },
    {
      skip: !selectedEduLevel || !selectedProgram,
    },
  );

  const batchSchemeMappingTableData = batchSchemeMappingData?.data;
  const programListDropdownData = programListData?.data?.programs_list;

  // Toggle modal visibility
  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  // Handle modal cancel action
  const handleOnCancel = () => {
    toggleModalOpen();
    // form.resetFields();
  };
  // Handle Program select change
  const handleProgramChange = (programUid: string) => {
    setSelectedProgram(programUid);
    // form.setFieldValue("program", programUid);
  };

  // Handle Education Level select change
  const handleEduLevelChange = (value: string, label: IValueLabel) => {
    setSelectedEduLevel(value);
    setSelectedEduLevelLabel(label.label);
  };

  const modifiedEduLevelsList =
    allEduLevels?.data?.edu_levels_list.reduce<Array<{ value: string; label: string }>>((acc, item) => {
      if (item.value === B_UG || item.value === C_PG) {
        if (!acc.some((el) => el.value === B_UG)) {
          acc.push({ value: B_UG, label: UG_PG });
        }
      } else {
        acc.push(item);
      }
      return acc;
    }, []) || [];

  // Ref to handle the initial fetch logic
  const initialFetchHandled = useRef(false);

  // Set initial selected education level when the data is available
  useEffect(() => {
    if (!isEduLevelsFetching && allEduLevels?.data.edu_levels_list.length && !initialFetchHandled.current) {
      const firstEduLevel = allEduLevels.data.edu_levels_list[0];

      if (firstEduLevel.value === B_UG || firstEduLevel.value === C_PG) {
        setSelectedEduLevel(B_UG);
        setSelectedEduLevelLabel(UG_PG);
      } else {
        // Otherwise, set it normally
        setSelectedEduLevel(firstEduLevel.value);
        setSelectedEduLevelLabel(firstEduLevel.label);
      }
      // Mark initial fetch as handled to avoid resetting
      initialFetchHandled.current = true;
    }
  }, [isEduLevelsFetching, allEduLevels, modifiedEduLevelsList]);

  // Update the selected program to the first program in the list when the edu level changes
  useEffect(() => {
    if (programListDropdownData && programListDropdownData.length > 0) {
      setSelectedProgram(programListDropdownData[0].value);
    }
  }, [programListDropdownData, setSelectedProgram]);

  return (
    <BatchSchemeMappingComponent
      eduLevels={modifiedEduLevelsList}
      selectedEduLevel={selectedEduLevel}
      selectedEduLevelLabel={selectedEduLevelLabel}
      isUniversity={orgType === UNIVERSITY}
      isModalOpen={isModalOpen}
      toggleModalOpen={toggleModalOpen}
      handleOnCancel={handleOnCancel}
      handleEduLevelChange={handleEduLevelChange}
      handleProgramChange={handleProgramChange}
      selectedProgram={selectedProgram}
      programListDropdownData={programListDropdownData || []}
      batchSchemeMappingData={batchSchemeMappingTableData || []}
    />
  );
};

export default BatchSchemeMappingContainer;
