import React, { useEffect, useState, useRef } from "react";
import { AntdForm } from "@/core/AntdWrappers";
import CourseCategoriesComponent from "@/features/Academics/CourseManagement/CourseMasters/ElectiveSpecialization/components/index";
import {
  IElectiveSpecializationType,
  ISubFaculty,
} from "@/features/Academics/CourseManagement/CourseMasters/course_master";
import {
  useAddElectiveSpecializationMutation,
  useListElectiveSpecializationQuery,
} from "@/features/Academics/CourseManagement/CourseMasters/ElectiveSpecialization/api";

const ElectiveSpecializationContainer: React.FC = () => {
  const [selectedSubFacultyLabel, setSelectedSubFacultyLabel] = useState<string>("");
  const [selectedSubFacultyValue, setSelectedSubFacultyValue] = useState<string>("");

  const { data: fetchElectiveSpecializationData } = useListElectiveSpecializationQuery(
    selectedSubFacultyValue ? { subfaculty_key: selectedSubFacultyValue } : {},
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();
  const [addElectiveSpecializationMutation] = useAddElectiveSpecializationMutation();

  const initialFetchHandled = useRef(false);

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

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
    <CourseCategoriesComponent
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
    />
  );
};

export default ElectiveSpecializationContainer;
