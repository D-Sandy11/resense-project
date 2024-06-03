/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { useFormik } from "formik";

import ProgramStructuresComponent from "../components";
import { programData } from "../utils";

const ProgramStructures: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  // Query to fetch faculty of Study list
  // const { data: facultyOfStudyList, isLoading } = useFetchFacultyOfStudyListQuery();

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
      programStructureList={programData}
      isLoading={false}
    />
  );
};

export default ProgramStructures;
