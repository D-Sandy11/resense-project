import React, { useState } from "react";
import BasicDetailsComponent from "../components/BasicDetailsComponent";
import { useFormik } from "formik";
import { basicDetailsInitialValues, validationSchemas } from "../utils";

const BasicDetailContainer: React.FC = () => {
  const [isBasicDetailsModalOpen, setIsBasicDetailsModalOpen] = useState(false);
  const toggleBasicDetailsModalOpen = () => setIsBasicDetailsModalOpen(!isBasicDetailsModalOpen);

  const formik = useFormik({
    initialValues: basicDetailsInitialValues,
    validationSchema: validationSchemas,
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
    <BasicDetailsComponent
      formik={formik}
      isBasicDetailsModalOpen={isBasicDetailsModalOpen}
      toggleBasicDetailsModalOpen={toggleBasicDetailsModalOpen}
      handleFormSubmit={handleFormSubmit}
    />
  );
};

export default BasicDetailContainer;
