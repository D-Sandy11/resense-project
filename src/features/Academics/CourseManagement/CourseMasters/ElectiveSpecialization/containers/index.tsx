import React, { useEffect, useState, useRef } from "react";

import ElectiveSpecializationComponent from "@/features/Academics/CourseManagement/CourseMasters/ElectiveSpecialization/components/index";

import { AntdForm } from "@/core/AntdWrappers";
import { skipToken } from "@reduxjs/toolkit/query";
import {
  useAddElectiveSpecializationMutation,
  useDownloadReportQuery,
  useListElectiveSpecializationQuery,
} from "@/features/Academics/CourseManagement/CourseMasters/ElectiveSpecialization/api";
import { API_URL } from "@/utils/constants/apiConstants";

import {
  IElectiveSpecializationType,
  ISubFaculty,
} from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";
const ElectiveSpecializationContainer: React.FC = () => {
  const [selectedSubFacultyLabel, setSelectedSubFacultyLabel] = useState<string>("");
  const [selectedSubFacultyValue, setSelectedSubFacultyValue] = useState<string>("");

  const { data: fetchElectiveSpecializationData } = useListElectiveSpecializationQuery(
    selectedSubFacultyValue ? { subfaculty_key: selectedSubFacultyValue } : {},
  );

  const { data: downloadReportData } = useDownloadReportQuery(
    fetchElectiveSpecializationData?.data.length && selectedSubFacultyValue
      ? { subfaculty_key: selectedSubFacultyValue }
      : skipToken,
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();
  const [addElectiveSpecializationMutation] = useAddElectiveSpecializationMutation();

  const initialFetchHandled = useRef(false);

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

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

  const handleOnSubmit = async (values: IElectiveSpecializationType) => {
    const response = await addElectiveSpecializationMutation({
      elective_specialization: {
        name: values.name,
        subfaculty_key: selectedSubFacultyValue,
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

  const handleSubfacultyChange = (value: string, option: ISubFaculty) => {
    form.setFieldValue("subfaculty_key", value);
    setSelectedSubFacultyLabel(option.label);
    setSelectedSubFacultyValue(option.value);
  };

  useEffect(() => {
    if (
      fetchElectiveSpecializationData?.sub_faculties &&
      !initialFetchHandled.current &&
      fetchElectiveSpecializationData?.sub_faculties?.length > 0
    ) {
      const firstSubFaculty = fetchElectiveSpecializationData.sub_faculties[0];
      setSelectedSubFacultyLabel(firstSubFaculty.label);
      setSelectedSubFacultyValue(firstSubFaculty.value);
      initialFetchHandled.current = true;
    }
  }, [fetchElectiveSpecializationData]);

  return (
    <ElectiveSpecializationComponent
      form={form}
      isModalOpen={isModalOpen}
      sub_faculties={fetchElectiveSpecializationData?.sub_faculties || []}
      dataSource={fetchElectiveSpecializationData?.data || []}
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

export default ElectiveSpecializationContainer;
