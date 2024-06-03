import React, { useState } from "react";
import { skipToken } from "@reduxjs/toolkit/query";
import { useFormik } from "formik";

import FacultyOfStudyComponent from "@/features/Settings/AcademicMasters/FacultyOfStudy/components";

import {
  useCreateNewFacultyOfStudyMutation,
  useFetchFacultyOfStudyListQuery,
  useFetchSubFacultyListQuery,
} from "@/features/Settings/AcademicMasters/FacultyOfStudy/api";

import { facultyInitialValues, validationSchema } from "@/features/Settings/AcademicMasters/FacultyOfStudy/utils";
import {
  ICreateFacultyResponse,
  IData,
  IfacultyAndSubFacultyDetails,
} from "@/features/Settings/AcademicMasters/FacultyOfStudy/faculty";

const FacultyOfStudy: React.FC = () => {
  // Create new faculty of study modal state and toggle function
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  // Query to fetch faculty of Study list
  const { data: facultyOfStudyList, isLoading } = useFetchFacultyOfStudyListQuery();

  // Query to fetch sub-faculty list
  const { data: subFacultyListData } = useFetchSubFacultyListQuery(
    isModalOpen ? { value: ["sub_faculties"] } : skipToken,
  );

  // Mutation to create new admin
  const [createNewFacultyOfStudyMutation] = useCreateNewFacultyOfStudyMutation();

  //formik configs
  const formik = useFormik({
    initialValues: facultyInitialValues,
    validationSchema: validationSchema,
    onSubmit: (values) => handleFormSubmit(values),
  });

  //On click of create new faculty of study button
  const handleFormSubmit = async (values: IfacultyAndSubFacultyDetails) => {
    const facultyData: IData = {
      faculty: {
        name: values.facultyOfStudy,
        sub_faculties: values.subFacultyOfStudy.map((subFaculty) => ({ name: subFaculty })),
      },
    };
    const response: ICreateFacultyResponse = await createNewFacultyOfStudyMutation(facultyData);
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
    <FacultyOfStudyComponent
      isModalOpen={isModalOpen}
      handleCreateFacultyClick={toggleModal}
      formik={formik}
      handleOnCancel={handleOnCancel}
      facultyOfStudyList={facultyOfStudyList?.data || []}
      isLoading={isLoading}
      subFacultyOptions={subFacultyListData?.data?.sub_faculties || []}
    />
  );
};

export default FacultyOfStudy;
