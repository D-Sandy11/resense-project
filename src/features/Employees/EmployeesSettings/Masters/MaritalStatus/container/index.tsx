import React, { useState } from "react";

import { AntdForm } from "@/core/AntdWrappers";
import {
  IErrorResponse,
  IMaritalStatusPayload,
} from "@/features/Employees/EmployeesSettings/Masters/MaritalStatus/MaritalStatus";
import MaritalStatusComponent from "@/features/Employees/EmployeesSettings/Masters/MaritalStatus/component";
import { useCreateMaritalStatusesMutation, useFetchMaritalStatusesQuery } from "../api";

const MaritalStatusContainer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();

  // Search state
  // const [searchTerm, setSearchTerm] = useState<string>("");
  const [createMaritalStatuses] = useCreateMaritalStatusesMutation();
  const { data } = useFetchMaritalStatusesQuery();
  const maritalStatusData = data?.data;
  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const handleOnCancel = () => {
    toggleModalOpen();
    form.resetFields();
  };

  const handleFormSubmit = async (values: IMaritalStatusPayload) => {
    console.log("Submitted values:", values);
    const response = await createMaritalStatuses(values);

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
    <MaritalStatusComponent
      form={form}
      toggleModalOpen={toggleModalOpen}
      isModalOpen={isModalOpen}
      handleOnCancel={handleOnCancel}
      handleFormSubmit={handleFormSubmit}
      maritalStatusData={maritalStatusData}
    />
  );
};

export default MaritalStatusContainer;
