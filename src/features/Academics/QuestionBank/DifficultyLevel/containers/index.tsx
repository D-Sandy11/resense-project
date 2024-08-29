import { AntdForm } from "@/core/AntdWrappers";
import { useAddDifficultyLevelMutation, useFetchDifficultyLevelListQuery } from "../../api";
import DifficultyLevelComponenet from "../components";
import { IDifficultyLevelApiResponseAttributes } from "../../QuestionBank";
import { useState } from "react";

const DifficultyLevelContainer = () => {
  const { data: fetchDifficultyLevelList, isLoading } = useFetchDifficultyLevelListQuery();
  const [form] = AntdForm.useForm();
  const [addDifficultyLevelMutation] = useAddDifficultyLevelMutation();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const handleOnSubmit = async (values: IDifficultyLevelApiResponseAttributes) => {
    const response = await addDifficultyLevelMutation({
      difficulty_level: {
        name: values.name,
      },
    });
    if (response.data?.success) {
      toggleModalOpen();
      form.resetFields();
    }
  };

  const handleOnCancel = () => {
    toggleModalOpen();
  };

  return (
    <DifficultyLevelComponenet
      dataSource={fetchDifficultyLevelList?.data || []}
      isModalOpen={isModalOpen}
      toggleModalOpen={toggleModalOpen}
      handleOnCancel={handleOnCancel}
      isLoading={isLoading}
      handleOnSubmit={handleOnSubmit}
      form={form}
    />
  );
};
export default DifficultyLevelContainer;
