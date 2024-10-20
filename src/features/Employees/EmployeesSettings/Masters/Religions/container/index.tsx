import React, { useState } from "react";
import ReligionsComponent from "@/features/Employees/EmployeesSettings/Masters/Religions/component/index";
import { AntdForm } from "@/core/AntdWrappers";
import { IReligionsPayload } from "@/features/Employees/EmployeesSettings/Masters/Religions/Religions";

const ReligionsContainer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const handleOnCancel = () => {
    toggleModalOpen();
    form.resetFields();
  };

  const addNewField = () => {
    const religions = form.getFieldValue("religion") || [];
    form.setFieldsValue({
      religion: [...religions, ""],
    });
  };

  const removeField = (fieldKey: number) => {
    const religions: string[] = form.getFieldValue("religion");
    const filteredReligions = religions.filter((_, index) => index !== fieldKey);
    form.setFieldsValue({ religion: filteredReligions });
  };

  const handleFormSubmit = (values: IReligionsPayload) => {
    console.log("Submitted values:", values);

    // Handle form submission logic here
    // handleOnCancel();
  };

  return (
    <ReligionsComponent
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

export default ReligionsContainer;
