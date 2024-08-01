import React, { useState } from "react";

import ResultToolTypeComponent from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/components/index";

import { AntdForm } from "@/core/AntdWrappers";
import {
  useListResultToolTypeQuery,
  useAddResultToolTypeMutation,
  useDownloadReportQuery,
} from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/api";
import { skipToken } from "@reduxjs/toolkit/query";

import { IResultToolTypeType } from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";
import { API_URL } from "@/utils/constants/apiConstants";

const FinalResultToolTypeContainer: React.FC = () => {
  const { data: fetchResultToolTypeData } = useListResultToolTypeQuery();
  const { data: downloadReportData } = useDownloadReportQuery(
    fetchResultToolTypeData?.data.length ? undefined : skipToken,
  );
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

  const handleOnDownload = async () => {
    if (downloadReportData?.success) {
      const fileUrl = `${API_URL}/${downloadReportData.file_path}`;
      const fileName = downloadReportData.file_name;

      try {
        const response = await fetch(fileUrl);
        const blob = await response.blob();

        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = fileName;

        document.body.appendChild(link);
        link.click();

        link.remove();
        URL.revokeObjectURL(link.href);
      } catch (error) {
        console.error("Error downloading file:", error);
      }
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
      handleOnDownload={handleOnDownload}
    />
  );
};

export default FinalResultToolTypeContainer;
