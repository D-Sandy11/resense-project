/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";

import ProgramListComponent from "../../SharedComponents/ProgramListComponent";

import { IProgramListing } from "../../program";
import { ISelectOption } from "@/features/Settings/settings";
import CustomStepperModal from "@/shared/CustomStepperModal";
import translator from "@/i18n/translator";
import { processProgramQualTitle, steps, updatedInitialValues } from "../../utils";
import { useFetchProgramQuery } from "../../api";
import { skipToken } from "@reduxjs/toolkit/query";

interface IProgramListContainer {
  type: string;
  programList: IProgramListing[];
  organisationType: string;
  departmentsList: ISelectOption[];
  programTypesList: ISelectOption[];
}
const ProgramsListContainer: React.FC<IProgramListContainer> = ({
  type,
  programList,
  organisationType,
  departmentsList,
  programTypesList,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const [selectedRowUid, setSelectedRowUid] = useState("");

  //Query to fetch selected program  data
  const { data, refetch, isLoading } = useFetchProgramQuery(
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
  const handleOnNext = async (isLastStep: any, nextStep: any) => {
    if (isLastStep) {
      nextStep();
    } else {
      toggleModal();
    }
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
      />
      <CustomStepperModal
        className="full-screen-modal"
        title={"View Program"}
        isOpen={isModalOpen}
        formName={"view program"}
        width={1000}
        closable={false}
        primaryButtonText={translator("settings.program.button.continue")}
        cancelText={translator("settings.program.button.cancel")}
        handleOnCancel={toggleModal}
        handleOnSubmit={handleOnNext}
        steps={steps}
        isDraftButton={false}
        initialValues={updatedInitialValues(programData, processedData)}
        isLoading={isLoading}
        isViewMode={true}
      />
    </>
  );
};

export default ProgramsListContainer;
