import React, { useState } from "react";
import ReligionsComponent from "@/features/Employees/EmployeesSettings/Masters/Religions/component/index";
import { AntdForm } from "@/core/AntdWrappers";
import { IErrorResponse, IReligionsPayload } from "@/features/Employees/EmployeesSettings/Masters/Religions/Religions";
import { useCreateReligionsMutation, useFetchReligionsQuery } from "../api";

const ReligionsContainer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();

  const [createReligions] = useCreateReligionsMutation();
  const { data } = useFetchReligionsQuery();

  const religionsData = data?.data;
  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const handleOnCancel = () => {
    toggleModalOpen();
    form.resetFields();
  };

  const addNewField = () => {
    const religions = form.getFieldValue("religions") || [];
    form.setFieldsValue({
      religions: [...religions, ""],
    });
  };

  const removeField = (fieldKey: number) => {
    const religions: string[] = form.getFieldValue("religions");
    const filteredReligions = religions.filter((_, index) => index !== fieldKey);
    form.setFieldsValue({ religions: filteredReligions });
  };

  const handleFormSubmit = async (values: IReligionsPayload) => {
    console.log("Submitted values:", values);
    const response = await createReligions(values);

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
      religionsData={religionsData}
      // handleOnSearch={handleOnSearch}
    />
  );
};

export default ReligionsContainer;
