import React, { useState } from "react";
import { useFormik } from "formik";

import EducationalUnitComponent from "@/features/Settings/EducationalUnit/components";

import {
  useCreateEducationalUnitMutation,
  useFetchEducationalUnitListQuery,
} from "@/features/Settings/EducationalUnit/api";

import { initialValues, validationSchema } from "@/features/Settings/EducationalUnit/utils";

import { IEducationalData, IEducationalUnitResponseData } from "@/features/Settings/EducationalUnit/educational";

const EducationalUnit: React.FC = () => {
  // Create new educational unit modal state and toggle function
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  // Query to fetch Educational Unit list
  const { data: educationalUnitList, isLoading } = useFetchEducationalUnitListQuery();

  // Mutation to create new admin
  const [createEducationalUnitMutation] = useCreateEducationalUnitMutation();

  //formik configs
  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: validationSchema,
    onSubmit: (values) => handleOnSubmit(values),
  });

  //On click of create new Educational unit button
  const handleOnSubmit = async (values: IEducationalData) => {
    const response: IEducationalUnitResponseData = await createEducationalUnitMutation({
      educational_unit: {
        name: values.name,
        code: values.code,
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
    <EducationalUnitComponent
      isModalOpen={isModalOpen}
      handleCreateClick={toggleModal}
      formik={formik}
      handleOnCancel={handleOnCancel}
      educationalUnitList={educationalUnitList?.data || []}
      isLoading={isLoading}
    />
  );
};

export default EducationalUnit;
