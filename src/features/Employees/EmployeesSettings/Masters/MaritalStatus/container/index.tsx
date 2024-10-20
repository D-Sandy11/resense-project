import React, { useState } from "react";

import { AntdForm } from "@/core/AntdWrappers";
import { IMaritalStatusPayload } from "@/features/Employees/EmployeesSettings/Masters/MaritalStatus/MaritalStatus";
import MaritalStatusComponent from "@/features/Employees/EmployeesSettings/Masters/MaritalStatus/component";

const MaritalStatusContainer: React.FC = () => {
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
    const maritalStatus = form.getFieldValue("maritalStatus") || [];
    form.setFieldsValue({
      maritalStatus: [...maritalStatus, ""],
    });
  };

  const removeField = (fieldKey: number) => {
    const maritalStatus: string[] = form.getFieldValue("maritalStatus");
    const filteredMaritalStatus = maritalStatus.filter((_, index) => index !== fieldKey);
    form.setFieldsValue({ maritalStatus: filteredMaritalStatus });
  };

  const handleFormSubmit = (values: IMaritalStatusPayload) => {
    console.log("Submitted values:", values);

    // Handle form submission logic here
    // handleOnCancel();
  };

  // // Handle search input change
  // const handleOnSearch = (value: string) => {
  //   setSearchTerm(value.toLowerCase());
  // };

  return (
    <MaritalStatusComponent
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

export default MaritalStatusContainer;
