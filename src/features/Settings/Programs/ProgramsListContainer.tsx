/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";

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
}
const ProgramsListContainer: React.FC<IProgramListContainer> = ({
  type,
  programList,
  organisationType,
  departmentsList,
  programTypesList,
  isDepartment,
  isLoading,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const [selectedRowUid, setSelectedRowUid] = useState("");

  //Query to fetch selected program  data
  const {
    data,
    refetch,
    isLoading: isProgramLoadinng,
  } = useFetchProgramQuery(
    selectedRowUid
      ? {
          uid: selectedRowUid,
        }
      : skipToken,
  );

  const programData = data?.data?.attributes;
  const processedData = processProgramQualTitle(data?.data);

  //Handle on row click
  const handleRowClick = (record: IProgramListing) => {
    toggleModal();
    setSelectedRowUid(record.attributes.uid);
    refetch();
  };

  //To handle edit program on submit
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

  return (
    <>
      <ProgramListComponent
        type={type}
        programList={programList}
        organisationType={organisationType}
        departmentsList={departmentsList}
        programTypesList={programTypesList}
        handleRowClick={handleRowClick}
        isDepartment={isDepartment}
        isLoading={isLoading}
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
