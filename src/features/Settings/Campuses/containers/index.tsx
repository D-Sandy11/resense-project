import { useState } from "react";

import CampusesComponent from "../components";

import { AntdForm } from "@/core/AntdWrappers";
import { useFetchEducationalUnitListQuery } from "../../EducationalUnit/api";
import { CAMPUS } from "../constants";

const Campuses = () => {
  const { data, isLoading } = useFetchEducationalUnitListQuery({ type: CAMPUS });

  const [form] = AntdForm.useForm();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleCreateModal = () => setIsModalOpen(!isModalOpen);

  const handleOnCancel = () => {
    toggleCreateModal();
    form.resetFields();
  };

  return (
    <CampusesComponent
      isModalOpen={isModalOpen}
      toggleCreateModal={toggleCreateModal}
      handleOnCancel={handleOnCancel}
      educationalUnitList={data?.data ?? []}
      isLoading={isLoading}
      form={form}
    />
  );
};

export default Campuses;
