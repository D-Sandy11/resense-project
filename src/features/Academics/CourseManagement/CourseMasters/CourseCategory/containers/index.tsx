import React, { useEffect, useState, useRef } from "react";
import {
  useListCourseCategoriesQuery,
  useAddCourseCategoryMutation,
} from "@/features/Academics/CourseManagement/CourseMasters/CourseCategory/api";
import { AntdForm } from "@/core/AntdWrappers";
import CourseCategoriesComponent from "@/features/Academics/CourseManagement/CourseMasters/CourseCategory/components/index";
import { ICourseCategoryType, ISubFaculty } from "@/features/Academics/CourseManagement/CourseMasters/course_master";

const CourseCategoriesContainer: React.FC = () => {
  const [selectedSubFacultyLabel, setSelectedSubFacultyLabel] = useState<string>("");
  const [selectedSubFacultyValue, setSelectedSubFacultyValue] = useState<string>("");

  const { data: fetchCourseCategoryData } = useListCourseCategoriesQuery(
    selectedSubFacultyValue ? { subfaculty_key: selectedSubFacultyValue } : {},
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
    />
  );
};

export default CourseCategoriesContainer;
