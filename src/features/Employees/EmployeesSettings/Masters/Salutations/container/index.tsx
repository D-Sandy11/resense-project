import React, { useState } from "react";
import SalutationsComponent from "../component";
import { AntdForm } from "@/core/AntdWrappers";
import { ISalutationsPayload } from "../Salutations";

const SalutationsContainer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const handleOnCancel = () => {
    toggleModalOpen();
    form.resetFields();
  };

  const addNewField = () => {
    const salutations = form.getFieldValue("salutations") || [];
    form.setFieldsValue({
      salutations: [...salutations, ""],
    });
  };

  const removeField = (fieldKey: number) => {
    const salutations: string[] = form.getFieldValue("salutations");
    const filteredSalutations = salutations.filter((_, index) => index !== fieldKey);
    form.setFieldsValue({ salutations: filteredSalutations });
  };

  const handleFormSubmit = (values: ISalutationsPayload) => {
    console.log("Submitted values:", values);

    // Handle form submission logic here
    // handleOnCancel();
  };

  return (
    <SalutationsComponent
      form={form}
      toggleModalOpen={toggleModalOpen}
      isModalOpen={isModalOpen}
      handleOnCancel={handleOnCancel}
      removeField={removeField}
      addNewField={addNewField}
      handleFormSubmit={handleFormSubmit}
    />
  );
};

export default SalutationsContainer;
