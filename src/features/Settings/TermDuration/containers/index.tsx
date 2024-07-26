import { useState } from "react";

import { useFormik } from "formik";

import TermDurationComponent from "@/features/Settings/TermDuration/components/TermDurationComponent";

import { termDurationEditValidationSchema, termDurationInitialValues } from "@/features/Settings/TermDuration/utils";

const TermDuration = () => {
  const [isEditModalOpen, setEditModalVisible] = useState(false);
  const toggleEditModal = () => setEditModalVisible(!isEditModalOpen);

  const [selectedTab, setSelectedTab] = useState("Diploma");

  const handleChange = (key: string) => {
    setSelectedTab(key);
  };

  const handleYearClick = (id: string) => {
    console.log("Clicked year ID:", id);
  };

  const formik = useFormik({
    initialValues: termDurationInitialValues,
    validationSchema: termDurationEditValidationSchema,
    onSubmit: (values, { setSubmitting }) => {
      //Remove is console after API implementation.
      console.log("Form submitted with values:", values);
      setSubmitting(false);
    },
  });

  const handleFormSubmit = () => {
    formik.handleSubmit();
  };

  return (
    <TermDurationComponent
      formik={formik}
      handleYearClick={handleYearClick}
      handleChange={handleChange}
      selectedTab={selectedTab}
      setSelectedTab={setSelectedTab}
      isEditModalOpen={isEditModalOpen}
      setEditModalVisible={setEditModalVisible}
      toggleEditModal={toggleEditModal}
      handleFormSubmit={handleFormSubmit}
    />
  );
};

export default TermDuration;
