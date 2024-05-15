/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { useFormik } from "formik";

import DepartmentComponent from "@/features/Settings/Departments/components";
import { createAcademicValidationSchema, createAcademicInitialValues } from "@/features/Settings/Departments/utils";
import { useCreateNewAdminMutation, useFetchAdminListQuery } from "@/features/Settings/Admins/api";
import session from "@/utils/helpers/session";
import { modifyDataForListing } from "@/utils/helpers/arrayUtils";
import { IAdminColumn } from "@/features/Settings/Admins/admins";

import { LOGGED_IN_USER } from "@/utils/constants/appConstants";
import { IDepartmentColumn } from "../department";

const Departments: React.FC = () => {
  const [isCreateAcademicModalOpen, setIsCreateAcademicModalOpen] = useState(false);
  const toggleCreateAcademicModal = () => {
    console.log("In toggle");
    setIsCreateAcademicModalOpen(!isCreateAcademicModalOpen);
  };

  const loggedInUser = session.getItem(LOGGED_IN_USER);

  // Create new admin modal state and toggle function
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleAddAdmin = () => setIsModalOpen(!isModalOpen);

  // State to maintain modified adminlist
  const [modifiedAdminList, setModifiedAdminList] = useState<IDepartmentColumn[]>([]);

  //Mutation to create new admin
  const [createAdminMutation] = useCreateNewAdminMutation();

  //Query to fetch Department list
  //   const { data: adminListData, isLoading } = useFetchAdminListQuery({
  //     filter: {
  //       user_type: "Admin",
  //       org_uid: loggedInUser.org_uid,
  //     },
  //   });

  const deptListData = {
    success: true,
    data: [
      {
        id: "1",
        type: "departments",
        attributes: {
          departmentName: "Civil Engineering",
          departmentCode: "CE",
          eduLevel: "UG/PG",
          facultyOfStudy: "Scinence and Technology",
          subFacultyOfStudy: "Engineerong",
          commencementYear: "1998-99",
        },
      },
      {
        id: "1",
        type: "departments",
        attributes: {
          departmentName: "Civil Engineering",
          departmentCode: "CE",
          eduLevel: "UG/PG",
          facultyOfStudy: "Scinence and Technology",
          subFacultyOfStudy: "Engineerong",
          commencementYear: "1998-99",
        },
      },
    ],
    message: "Bank accounts successfully retrieved.",
  };

  const nonAcaDeptListData = [
    {
      id: "1",
      type: "departments",
      attributes: {
        departmentName: "Civil Engineering",
      },
    },
    {
      id: "2",
      type: "departments",
      attributes: {
        departmentName: "Civil Engineering",
      },
    },
  ];

  //formik configs
  const formik = useFormik({
    initialValues: createAcademicInitialValues,
    validationSchema: createAcademicValidationSchema,
    onSubmit: (values, { setSubmitting }) => {
      console.log("Form submitted with values:", values);
      setSubmitting(false);
    },
  });

  //On click of cancel button
  const handleOnCancel = () => {
    toggleCreateAcademicModal();
    formik.resetForm();
  };

  //On click of add button
  const handleOnCreateDepartment = async (values: any) => {
    const { data }: any = await createAdminMutation({
      department: {
        name: "Electrical Engineering",
        code: "EE",
        edu_levels: "UG",
        faculty_of_study_uid: "dcc5c7a9-5e51-4ad8-bd14-6500243f6061",
        subfaculty_of_study: ["Architecture", "Science"],
        commencement_year: "2003-04",
      },
    });
    data?.success && toggleCreateAcademicModal();
    data?.success && formik.resetForm();
  };

  //To modify the data to show it in table
  // useEffect(() => {
  //   setModifiedAdminList(modifyDataForListing(deptListData));
  // }, [deptListData]);

  return (
    <DepartmentComponent
      toggleCreateAcademicDept={toggleCreateAcademicModal}
      isCreateAcademicModalOpen={isCreateAcademicModalOpen}
      handleOnCancel={handleOnCancel}
      departmentListData={modifyDataForListing(deptListData)}
      nonAcademicDeptList={nonAcaDeptListData}
      isLoading={false}
      formik={formik}
    />
  );
};

export default Departments;
