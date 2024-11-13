/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect, useMemo } from "react";

import ProgramListComponent from "./Shared/components/ProgramListComponent";

import { IProgramListing } from "./program";
import { ISelectOption } from "@/features/Settings/settings";
import CustomStepperModal from "@/shared/CustomStepperModal";
import translator from "@/i18n/translator";
import { instituteSteps, processProgramQualTitle, steps, updatedInitialValues } from "./utils";
import { useFetchProgramQuery } from "./api";
import { skipToken } from "@reduxjs/toolkit/query";

interface IProgramListContainer {
  type: string;
  programList: IProgramListing[];
  organisationType: string;
  departmentsList: ISelectOption[];
  programTypesList: ISelectOption[];
  isDepartment: boolean;
  isLoading: boolean;
  educationalUnitOptions: ISelectOption[];
}

const ProgramsListContainer: React.FC<IProgramListContainer> = ({
  type,
  programList,
  organisationType,
  departmentsList,
  programTypesList,
  isDepartment,
  isLoading,
  educationalUnitOptions,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRowUid, setSelectedRowUid] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const toggleModal = () => setIsModalOpen(!isModalOpen);

  useEffect(() => {
    // Reset the search term when the program list changes
    setSearchTerm("");
  }, [programList]);

  // Query to fetch selected program data
  const {
    data,
    refetch,
    isLoading: isProgramLoadinng,
  } = useFetchProgramQuery(selectedRowUid ? { uid: selectedRowUid } : skipToken);

  console.log("selectedRowUid", selectedRowUid);

  const programData = data?.data?.attributes;
  const processedData = processProgramQualTitle(data?.data);

  // Handle on row click
  const handleRowClick = (record: IProgramListing) => {
    toggleModal();
    console.log("selectedRowUid", selectedRowUid);
    setSelectedRowUid(record.attributes.uid);
  };

  // Use useEffect to trigger refetch when selectedRowUid changes
  useEffect(() => {
    if (selectedRowUid) {
      refetch(); // Refetch only when selectedRowUid changes
    }
  }, [selectedRowUid, refetch]);

  // Handle edit program on submit
  const handleOnNext = async (
    _values: { [key: string]: any },
    _currentStep: number,
    isLastStep: boolean,
    nextStep: () => void,
    _isDraft: boolean,
    handleCancel: () => void,
  ) => {
    if (isLastStep) {
      nextStep();
    } else {
      handleCancel();
    }
  };

  const handleOnCancel = () => {
    toggleModal();
  };

  // Update the search term when the user types in the search input
  const handleonProgramSearch = (searchTerm: string) => {
    setSearchTerm(searchTerm.trim().toLowerCase());
  };

  // Memoize the filtered program list to avoid unnecessary calculations
  const filteredProgramList = useMemo(() => {
    if (!searchTerm) return programList; // Return the full list if there's no search term

    // Filter the program list based on the search term
    return programList.filter((program) => program.attributes.name.toLowerCase().includes(searchTerm));
  }, [programList, searchTerm]); // Dependencies are programList and searchTerm

  return (
    <>
      <ProgramListComponent
        type={type}
        programList={filteredProgramList} // Pass the filtered list here
        organisationType={organisationType}
        departmentsList={departmentsList}
        programTypesList={programTypesList}
        handleRowClick={handleRowClick}
        isDepartment={isDepartment}
        isLoading={isLoading}
        handleonProgramSearch={handleonProgramSearch}
        educationalUnitOptions={educationalUnitOptions}
      />
      <CustomStepperModal
        className="full-screen-modal"
        title={translator(
          isDepartment ? "settings.program.viewDepartmentTitle" : "settings.program.viewInstituteTitle",
        )}
        isOpen={isModalOpen}
        formName={"view program"}
        width={1000}
        closable={false}
        primaryButtonText={translator("settings.program.button.continue")}
        cancelText={translator("settings.program.button.cancel")}
        handleOnCancel={handleOnCancel}
        handleOnSubmit={handleOnNext}
        steps={isDepartment ? steps : instituteSteps}
        isDraftButton={false}
        initialValues={updatedInitialValues(programData, processedData)}
        isLoading={isProgramLoadinng}
        isViewMode={true}
        uid={selectedRowUid}
      />
    </>
  );
};

export default ProgramsListContainer;
