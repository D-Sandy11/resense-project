/* eslint-disable @typescript-eslint/no-explicit-any */
import { AntdForm } from "@/core/AntdWrappers";
import React, { useState } from "react";
import EmployeeNumberSeriesComponent from "@/features/Employees/EmployeesSettings/Masters/EmployeeNumberSeries/component";

const EmployeeNumberSeriesContainer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const handleOnCancel = () => {
    toggleModalOpen();
    form.resetFields();
  };

  //   TODO: fix any
  const handleFormSubmit = (values: any) => {
    console.log("Submitted values:", values);

    // Handle form submission logic here
  };
  return (
    <EmployeeNumberSeriesComponent
      form={form}
      toggleModalOpen={toggleModalOpen}
      isModalOpen={isModalOpen}
      handleOnCancel={handleOnCancel}
      handleFormSubmit={handleFormSubmit}
    />
  );
};

export default EmployeeNumberSeriesContainer;
