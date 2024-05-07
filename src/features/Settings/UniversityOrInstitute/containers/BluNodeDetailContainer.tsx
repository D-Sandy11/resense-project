import React, { useState } from "react";
import BluNodeDetailsComponent from "../components/BluNodeDetailsComponent";
import { useFormik } from "formik";
import { bluNodeDeailsValidationSchemas, bluNodeDetailsInitialValues } from "../utils";

const BluNodeDetailContainer: React.FC = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [modalIdentifier, setModalIdentifier] = useState("");

  const handleModalIdentifier = (identifier: string) => {
    setModalIdentifier(identifier);
  };

  const toggleModal = () => setIsModalVisible(!isModalVisible);

  const formik = useFormik({
    initialValues: bluNodeDetailsInitialValues,
    validationSchema: bluNodeDeailsValidationSchemas,
    onSubmit: (values, { setSubmitting }) => {
      console.log("Form submitted with values:", values);
      setSubmitting(false);
    },
  });

  const handleFormSubmit = () => {
    formik.handleSubmit();
  };

  return (
    <BluNodeDetailsComponent
      isModalVisible={isModalVisible}
      modalIdentifier={modalIdentifier}
      handleModalIdentifier={handleModalIdentifier}
      toggleModal={toggleModal}
      formik={formik}
      handleFormSubmit={handleFormSubmit}
    />
  );
};

export default BluNodeDetailContainer;
