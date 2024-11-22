import { useFetchEducationalUnitListQuery } from "../../EducationalUnit/api";
import CampusesComponent from "../components";
import { useState } from "react";
import { AntdForm } from "@/core/AntdWrappers";

const Campuses = () => {
  const { data, isLoading } = useFetchEducationalUnitListQuery({ type: "campus" });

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
