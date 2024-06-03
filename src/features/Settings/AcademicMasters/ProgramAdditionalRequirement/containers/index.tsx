import React, { useState } from "react";
import { useFormik } from "formik";

import ProgramAdditonalRequirementComponent from "@/features/Settings/AcademicMasters/ProgramAdditionalRequirement/components/index";

import {
  useCreateNewProgramAdditionalRequirementMutation,
  useFetchProgramAdditionalRequirementListQuery,
} from "@/features/Settings/AcademicMasters/ProgramAdditionalRequirement/api";

import {
  initialValues,
  validationSchema,
} from "@/features/Settings/AcademicMasters/ProgramAdditionalRequirement/utils";

import {
  ICreateProgramRequirementResponse,
  IProgramData,
} from "@/features/Settings/AcademicMasters/ProgramAdditionalRequirement/requirement";

const ProgramAdditonalRequirement: React.FC = () => {
  // Create new additional program modal state and toggle function
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  // Query to fetch Additional Program Requirement list
  const { data: addtionalProgramList, isLoading } = useFetchProgramAdditionalRequirementListQuery();

  // Mutation to create new admin
  const [createNewProgramAdditionalRequirementMutation] = useCreateNewProgramAdditionalRequirementMutation();

  //formik configs
  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: validationSchema,
    onSubmit: (values) => handleFormSubmit(values),
  });

  //On click of create new program additional requirement button
  const handleFormSubmit = async (values: IProgramData) => {
    const response: ICreateProgramRequirementResponse = await createNewProgramAdditionalRequirementMutation({
      program_requirement: {
        name: values.program,
      },
    });

    const { data } = response;

    if (data?.success) {
      toggleModal();
      formik.resetForm();
    }
  };

  //On click of cancel button
  const handleOnCancel = () => {
    toggleModal();
    formik.resetForm();
  };

  return (
    <ProgramAdditonalRequirementComponent
      isModalOpen={isModalOpen}
      handleCreateClick={toggleModal}
      formik={formik}
      handleOnCancel={handleOnCancel}
      additionalProgramList={addtionalProgramList?.data || []}
      isLoading={isLoading}
    />
  );
};

export default ProgramAdditonalRequirement;
