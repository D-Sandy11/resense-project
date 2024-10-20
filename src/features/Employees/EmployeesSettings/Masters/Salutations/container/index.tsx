import React, { useState } from "react";
import SalutationsComponent from "@/features/Employees/EmployeesSettings/Masters/Salutations/component/index";
import { AntdForm } from "@/core/AntdWrappers";
import { ISalutationsPayload } from "@/features/Employees/EmployeesSettings/Masters/Salutations/Salutations";

const SalutationsContainer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();

  // Search state
  // const [searchTerm, setSearchTerm] = useState<string>("");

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

  // // Handle search input change
  // const handleOnSearch = (value: string) => {
  //   setSearchTerm(value.toLowerCase());
  // };

  return (
    <SalutationsComponent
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

export default SalutationsContainer;
