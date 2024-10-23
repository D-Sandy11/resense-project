import React, { useState } from "react";
import SalutationsComponent from "@/features/Employees/EmployeesSettings/Masters/Salutations/component/index";
import { AntdForm } from "@/core/AntdWrappers";
import {
  IErrorResponse,
  ISalutationsPayload,
} from "@/features/Employees/EmployeesSettings/Masters/Salutations/Salutations";
import { useCreateSalutationsMutation, useFetchSalutationsQuery } from "../api";

const SalutationsContainer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();

  // Search state
  // const [searchTerm, setSearchTerm] = useState<string>("");

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const [createSalutations] = useCreateSalutationsMutation();
  const { data } = useFetchSalutationsQuery();

  const fetchSalutationsData = data?.data;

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

  const handleFormSubmit = async (values: ISalutationsPayload) => {
    const response = await createSalutations(values);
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
      fetchSalutationsData={fetchSalutationsData || []}
      // handleOnSearch={handleOnSearch}
    />
  );
};

export default SalutationsContainer;
