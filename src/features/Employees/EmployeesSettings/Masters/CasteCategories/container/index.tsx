import React, { useState } from "react";
import CasteCategoriesComponent from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/component/index";
import { AntdForm } from "@/core/AntdWrappers";
import { ICasteCategoriesPayload } from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/CasteCategories";

const CasteCategoriesContainer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const handleOnCancel = () => {
    toggleModalOpen();
    form.resetFields();
  };

  const addNewField = () => {
    const casteCategories = form.getFieldValue("caste_category") || [];
    form.setFieldsValue({
      caste_category: [...casteCategories, ""],
    });
  };

  const removeField = (fieldKey: number) => {
    const casteCategories: string[] = form.getFieldValue("caste_category");
    const filteredCasteCategories = casteCategories.filter((_, index) => index !== fieldKey);
    form.setFieldsValue({ caste_category: filteredCasteCategories });
  };

  const handleFormSubmit = (values: ICasteCategoriesPayload) => {
    console.log("Submitted values:", values);

    // Handle form submission logic here
    // handleOnCancel();
  };

  return (
    <CasteCategoriesComponent
      form={form}
      toggleModalOpen={toggleModalOpen}
      isModalOpen={isModalOpen}
      handleOnCancel={handleOnCancel}
      removeField={removeField}
      addNewField={addNewField}
      handleFormSubmit={handleFormSubmit}
      // handleOnSearch={handleOnSearch}
    />
  );
};

export default CasteCategoriesContainer;
