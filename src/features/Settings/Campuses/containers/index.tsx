import { useState } from "react";

import CampusesComponent from "@/features/Settings/Campuses/components/index";

import { AntdForm } from "@/core/AntdWrappers";
import { useFetchEducationalUnitListQuery } from "@/features/Settings/EducationalUnit/api";

import { CAMPUS } from "@/features/Settings/Campuses/constants";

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
