/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { useFormik } from "formik";

import ProgramStructuresComponent from "@/features/Settings/AcademicMasters/ProgramStructures/components";

import { useFetchProgramStructureListQuery } from "@/features/Settings/AcademicMasters/ProgramStructures/api";

const ProgramStructures: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  // Query to fetch faculty of Study list
  const { data: programStructuresList, isLoading } = useFetchProgramStructureListQuery({}, { refetchOnFocus: true });

  //formik configs
  const formik = useFormik({
    initialValues: {},
    validationSchema: {},
    onSubmit: (values: any) => handleFormSubmit(values),
  });

  //handle on create new program structure
  const handleFormSubmit = async (values: any) => {
    console.log(values);
  };

  //handle on cancel button
  const handleOnCancel = () => {
    toggleModal();
    formik.resetForm();
  };

  return (
    <ProgramStructuresComponent
      isModalOpen={isModalOpen}
      handleCreateFacultyClick={toggleModal}
      formik={formik}
      handleOnCancel={handleOnCancel}
      programStructureList={programStructuresList?.data}
      isLoading={isLoading}
    />
  );
};

export default ProgramStructures;
