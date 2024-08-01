import React, { useEffect, useState, useRef } from "react";

import CourseCategoriesComponent from "@/features/Academics/CourseManagement/CourseMasters/CourseCategory/components/index";

import {
  useListCourseCategoriesQuery,
  useAddCourseCategoryMutation,
  useDownloadReportQuery,
} from "@/features/Academics/CourseManagement/CourseMasters/CourseCategory/api";
import { skipToken } from "@reduxjs/toolkit/query";
import { AntdForm } from "@/core/AntdWrappers";

import { ICourseCategoryType, ISubFaculty } from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";
import { API_URL } from "@/utils/constants/apiConstants";

const CourseCategoriesContainer: React.FC = () => {
  const [selectedSubFacultyLabel, setSelectedSubFacultyLabel] = useState<string>("");
  const [selectedSubFacultyValue, setSelectedSubFacultyValue] = useState<string>("");

  const { data: fetchCourseCategoryData } = useListCourseCategoriesQuery(
    selectedSubFacultyValue ? { subfaculty_key: selectedSubFacultyValue } : {},
  );

  const { data: downloadReportData } = useDownloadReportQuery(
    fetchCourseCategoryData?.data.length && selectedSubFacultyValue
      ? { subfaculty_key: selectedSubFacultyValue }
      : skipToken,
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();
  const [addCourseCategoryMutation] = useAddCourseCategoryMutation();

  const initialFetchHandled = useRef(false);

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const handleOnSubmit = async (values: ICourseCategoryType) => {
    const response = await addCourseCategoryMutation({
      course_category: {
        name: values.name,
        subfaculty_key: selectedSubFacultyValue,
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

  const handleSubfacultyChange = (value: string, option: ISubFaculty) => {
    form.setFieldValue("subfaculty_key", value);
    setSelectedSubFacultyLabel(option.label);
    setSelectedSubFacultyValue(option.value);
  };

  useEffect(() => {
    if (
      fetchCourseCategoryData?.sub_faculties &&
      !initialFetchHandled.current &&
      fetchCourseCategoryData?.sub_faculties?.length > 0
    ) {
      const firstSubFaculty = fetchCourseCategoryData.sub_faculties[0];
      setSelectedSubFacultyLabel(firstSubFaculty.label);
      setSelectedSubFacultyValue(firstSubFaculty.value);
      initialFetchHandled.current = true;
    }
  }, [fetchCourseCategoryData]);

  return (
    <CourseCategoriesComponent
      form={form}
      isModalOpen={isModalOpen}
      sub_faculties={fetchCourseCategoryData?.sub_faculties || []}
      dataSource={fetchCourseCategoryData?.data || []}
      toggleModalOpen={toggleModalOpen}
      handleFormSubmit={handleFormSubmit}
      handleOnCancel={handleOnCancel}
      handleSubfacultyChange={handleSubfacultyChange}
      selectedSubFacultyLabel={selectedSubFacultyLabel}
      selectedSubFacultyValue={selectedSubFacultyValue}
      handleOnDownload={handleOnDownload}
    />
  );
};

export default CourseCategoriesContainer;
