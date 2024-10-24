import React, { useState } from "react";
import CastesComponent from "@/features/Employees/EmployeesSettings/Masters/Castes/component/index";
import { AntdForm } from "@/core/AntdWrappers";
import { ICastesPayload, IErrorResponse } from "@/features/Employees/EmployeesSettings/Masters/Castes/Castes";
import {
  useCreateCastesMutation,
  useFetchCastesQuery,
} from "@/features/Employees/EmployeesSettings/Masters/Castes/api";
import { useFetchReligionsQuery } from "../../Religions/api";

const CastesContainer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();

  const [createCastes] = useCreateCastesMutation();
  const { data } = useFetchCastesQuery();
  const { data: religionsData } = useFetchReligionsQuery();

  const religionsValueLabelData = religionsData?.data?.map((religion) => {
    return { value: religion.attributes.uid, label: religion.attributes.name };
  });

  const castesData = data?.data;

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const handleOnCancel = () => {
    toggleModalOpen();
    form.resetFields();
  };

  const handleFormSubmit = async (values: ICastesPayload) => {
    console.log("Submitted values:", values);
    const response = await createCastes(values);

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
    <CastesComponent
      form={form}
      toggleModalOpen={toggleModalOpen}
      isModalOpen={isModalOpen}
      handleOnCancel={handleOnCancel}
      handleFormSubmit={handleFormSubmit}
      castesData={castesData}
      religionsValueLabelData={religionsValueLabelData}
    />
  );
};

export default CastesContainer;
