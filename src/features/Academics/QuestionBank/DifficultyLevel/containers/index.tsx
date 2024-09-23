import { useState } from "react";

import DifficultyLevelComponenet from "@/features/Academics/QuestionBank/DifficultyLevel/components/index.tsx";

import { AntdForm } from "@/core/AntdWrappers";

import {
  useAddDifficultyLevelMutation,
  useFetchDifficultyLevelListQuery,
} from "@/features/Academics/QuestionBank/api.ts";
import { IDifficultyLevelApiResponseAttributes } from "@/features/Academics/QuestionBank/QuestionBank";
import { IErrorResponse } from "@/features/Settings/settings";
import { useNavigate } from "react-router-dom";
import { ACADEMICS_ROUTES } from "@/utils/constants/routeConstants";

const { QUESTION_BANK } = ACADEMICS_ROUTES;

const DifficultyLevelContainer = () => {
  const { data: fetchDifficultyLevelList, isLoading } = useFetchDifficultyLevelListQuery();
  const [form] = AntdForm.useForm();
  const [addDifficultyLevelMutation] = useAddDifficultyLevelMutation();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const navigate = useNavigate(); // Initialize useNavigate

  const handleArrowClick = () => {
    navigate(QUESTION_BANK);
  };

  const handleOnSubmit = async (values: IDifficultyLevelApiResponseAttributes) => {
    const response = await addDifficultyLevelMutation({
      difficulty_level: {
        name: values.name,
      },
    });
    if (response.data?.success) {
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
      handleArrowClick={handleArrowClick}
      form={form}
    />
  );
};
export default DifficultyLevelContainer;
