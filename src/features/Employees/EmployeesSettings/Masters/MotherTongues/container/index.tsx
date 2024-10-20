import React, { useState } from "react";
import MotherTonguesComponent from "@/features/Employees/EmployeesSettings/Masters/MotherTongues/component/index";
import { AntdForm } from "@/core/AntdWrappers";
import { IMotherTonguesPayload } from "@/features/Employees/EmployeesSettings/Masters/MotherTongues/MotherTongues";

const MotherTonguesContainer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const handleOnCancel = () => {
    toggleModalOpen();
    form.resetFields();
  };

  const addNewField = () => {
    const motherTongues = form.getFieldValue("mother_tongues") || [];
    form.setFieldsValue({
      mother_tongues: [...motherTongues, ""],
    });
  };

  const removeField = (fieldKey: number) => {
    const motherTongues: string[] = form.getFieldValue("mother_tongues");
    const filteredMotherTongues = motherTongues.filter((_, index) => index !== fieldKey);
    form.setFieldsValue({ mother_tongues: filteredMotherTongues });
  };

  const handleFormSubmit = (values: IMotherTonguesPayload) => {
    console.log("Submitted values:", values);

    // Handle form submission logic here
    // handleOnCancel();
  };

  return (
    <MotherTonguesComponent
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

export default MotherTonguesContainer;
