import React, { useState } from "react";

import DifficultyLevelComponenet from "@/features/Academics/QuestionBank/DifficultyLevel/components/index.tsx";

import NewCustomModal from "@/shared/NewCustomModal";
import { AntdForm } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import {
  useFetchDifficultyLevelListQuery,
  useAddDifficultyLevelMutation,
} from "@/features/Academics/QuestionBank/api.ts";

import {
  IDifficultyLevelApiResponseAttributes,
  IDifficultyLevelContainer,
} from "@/features/Academics/QuestionBank/QuestionBank";

const DifficultyLevelContainer: React.FC<IDifficultyLevelContainer> = ({ isModalOpen, toggleModalOpen }) => {
  const { data: fetchDifficultyLevelList, isLoading } = useFetchDifficultyLevelListQuery();
  const [form] = AntdForm.useForm();
  const [addDifficultyLevelMutation] = useAddDifficultyLevelMutation();
  const [isSubModalOpen, setIsSubModalOpen] = useState(false);

  const toggleSubModalOpen = () => setIsSubModalOpen(!isSubModalOpen);

  const handleOnSubmit = async (values: IDifficultyLevelApiResponseAttributes) => {
    const response = await addDifficultyLevelMutation({
      difficulty_level: {
        name: values.name,
      },
    });
    if (response.data?.success) {
      toggleSubModalOpen();
      form.resetFields();
    }
  };

  const handleOnCancel = () => {
    toggleModalOpen(false);
  };

  const handleOnSubModalCancel = () => {
    toggleSubModalOpen();
  };
  return (
    <NewCustomModal
      title={translator("questionBank.difficultyLevels.title")}
      isOpen={isModalOpen}
      closable={false}
      cancelText={translator("courseMaster.cancelButton")}
      handleOnCancel={handleOnCancel}
      className="rs-org-modal rs-org-modal-md"
      showButton={true}
    >
      <DifficultyLevelComponenet
        dataSource={fetchDifficultyLevelList?.data || []}
        isModalOpen={isSubModalOpen}
        toggleModalOpen={toggleSubModalOpen}
        handleOnCancel={handleOnSubModalCancel}
        isLoading={isLoading}
        handleOnSubmit={handleOnSubmit}
        form={form}
      />
    </NewCustomModal>
  );
};
export default DifficultyLevelContainer;
