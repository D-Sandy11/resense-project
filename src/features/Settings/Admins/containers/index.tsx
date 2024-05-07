import React, { useState } from "react";
import { useFormik } from "formik";
import AdminsComponent from "@/features/Settings/Admins/components/AdminComponent";
import { addAdminInitialValues, validationSchema } from "@/features/Settings/Admins/utils";

const Admins: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleAddAdmin = () => setIsModalOpen(!isModalOpen);

  const formik = useFormik({
    initialValues: addAdminInitialValues,
    validationSchema: validationSchema,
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
    <AdminsComponent
      toggleAddAdmin={toggleAddAdmin}
      isModalOpen={isModalOpen}
      handleFormSubmit={handleFormSubmit}
      formik={formik}
    />
  );
};

export default Admins;
