import React, { useState } from "react";
import AcademicYearsComponent from "@/features/Settings/AcademicYear/components";
import { useFormik } from "formik";
import { AcademicYearInitialValues, EditAcademicYearValidationSchema } from "@/features/Settings/AcademicYear/utils";

const AcademicYear: React.FC = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isEditModalVisible, setEditModalVisible] = useState(false);

  const toggleModal = () => setIsModalVisible(!isModalVisible);
  const toggleEditModal = () => setEditModalVisible(!isEditModalVisible);

  const formik = useFormik({
    initialValues: AcademicYearInitialValues,
    validationSchema: EditAcademicYearValidationSchema,
    onSubmit: (values, { setSubmitting }) => {
      console.log("Form submitted with values:", values);
      setSubmitting(false);
    },
  });

  const handleYearClick = (id: string) => {
    console.log("Clicked year ID:", id);
  };

  return (
    <AcademicYearsComponent
      handleButtonClick={toggleModal}
      handleYearClick={handleYearClick}
      handleEditClick={toggleEditModal}
      isModalVisible={isModalVisible}
      isEditModalVisible={isEditModalVisible}
      formik={formik}
    />
  );
};

export default AcademicYear;
