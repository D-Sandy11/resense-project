// CastesContainer.tsx
import React, { useState } from "react";
import CastesComponent from "../component/index";
import { AntdForm } from "@/core/AntdWrappers";
import { ICastesPayload } from "../Castes";

const CastesContainer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const handleOnCancel = () => {
    toggleModalOpen();
    form.resetFields();
  };

  const handleFormSubmit = (values: ICastesPayload) => {
    console.log("Submitted values:", values);
    // Handle form submission logic here
    // handleOnCancel();
  };

  return (
    <CastesComponent
      form={form}
      toggleModalOpen={toggleModalOpen}
      isModalOpen={isModalOpen}
      handleOnCancel={handleOnCancel}
      handleFormSubmit={handleFormSubmit}
    />
  );
};

export default CastesContainer;
