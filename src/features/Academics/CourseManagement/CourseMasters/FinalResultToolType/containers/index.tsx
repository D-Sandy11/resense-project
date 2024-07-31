import React, { useState } from "react";
import { AntdForm } from "@/core/AntdWrappers";
import {
  useListResultToolTypeQuery,
  useAddResultToolTypeMutation,
} from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/api";
import ResultToolTypeComponent from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/components/index";
import { IResultToolTypeType } from "@/features/Academics/CourseManagement/CourseMasters/course_master";

const FinalResultToolTypeContainer: React.FC = () => {
  const { data: fetchResultToolTypeData } = useListResultToolTypeQuery();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();
  const [addResultToolTypeMutation] = useAddResultToolTypeMutation();
  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const handleOnSubmit = async (values: IResultToolTypeType) => {
    const response = await addResultToolTypeMutation({
      tool_types: {
        name: values.name,
      },
    });
    if (response.data?.success) {
      toggleModalOpen();
      form.resetFields();
    }
  };

  const handleFormSubmit = () => {
    form
      .validateFields()
      .then((values) => handleOnSubmit(values))
      .catch((info) => console.log("Validate Failed:", info));
  };

  const handleOnCancel = () => {
    toggleModalOpen();
  };

  return (
    <ResultToolTypeComponent
      form={form}
      isModalOpen={isModalOpen}
      dataSource={fetchResultToolTypeData?.data || []}
      toggleModalOpen={toggleModalOpen}
      handleFormSubmit={handleFormSubmit}
      handleOnCancel={handleOnCancel}
    />
  );
};

export default FinalResultToolTypeContainer;
