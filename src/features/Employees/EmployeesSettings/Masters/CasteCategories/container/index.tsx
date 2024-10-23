import React, { useState } from "react";
import CasteCategoriesComponent from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/component/index";
import { AntdForm } from "@/core/AntdWrappers";
import {
  ICasteCategoriesPayload,
  IErrorResponse,
} from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/CasteCategories";
import { useCreateCasteCategoriesMutation, useFetchCasteCategoriesQuery } from "../api";

const CasteCategoriesContainer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();

  const [createCasteCategories] = useCreateCasteCategoriesMutation();
  const { data } = useFetchCasteCategoriesQuery();
  const casteCategoriesData = data?.data;

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const handleOnCancel = () => {
    toggleModalOpen();
    form.resetFields();
  };

  const handleFormSubmit = async (values: ICasteCategoriesPayload) => {
    const response = await createCasteCategories(values);
    if (response?.data?.success) {
      toggleModalOpen();
      form.resetFields();
    } else {
      const error = response.error as IErrorResponse;

      const fieldErrors = Object.entries(error.data).map(([field, errorMessages]) => ({
        name: field,
        errors: Array.isArray(errorMessages) ? errorMessages : [errorMessages as string],
      }));
      form.setFields(fieldErrors);
    }
  };

  return (
    <CasteCategoriesComponent
      form={form}
      toggleModalOpen={toggleModalOpen}
      isModalOpen={isModalOpen}
      handleOnCancel={handleOnCancel}
      // removeField={removeField}
      // addNewField={addNewField}
      handleFormSubmit={handleFormSubmit}
      casteCategoriesData={casteCategoriesData}
      // handleOnSearch={handleOnSearch}
    />
  );
};

export default CasteCategoriesContainer;
