import React, { useState } from "react";
import MotherTonguesComponent from "@/features/Employees/EmployeesSettings/Masters/MotherTongues/component/index";
import { AntdForm } from "@/core/AntdWrappers";
import {
  IErrorResponse,
  IMotherTonguesPayload,
} from "@/features/Employees/EmployeesSettings/Masters/MotherTongues/MotherTongues";
import { useCreateMotherTonguesMutation, useFetchMotherTonguesQuery } from "../api";

const MotherTonguesContainer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);
  const [createMotherTongues] = useCreateMotherTonguesMutation();
  const { data } = useFetchMotherTonguesQuery();
  const motherTongues = data?.data || [];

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

  const handleFormSubmit = async (values: IMotherTonguesPayload) => {
    const response = await createMotherTongues(values);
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
    <MotherTonguesComponent
      form={form}
      toggleModalOpen={toggleModalOpen}
      isModalOpen={isModalOpen}
      handleOnCancel={handleOnCancel}
      removeField={removeField}
      addNewField={addNewField}
      handleFormSubmit={handleFormSubmit}
      motherTonguesData={motherTongues}
      // handleOnSearch={handleOnSearch}
    />
  );
};

export default MotherTonguesContainer;
