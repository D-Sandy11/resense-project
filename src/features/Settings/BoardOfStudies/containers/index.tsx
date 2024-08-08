import { useEffect, useState } from "react";

import BoardOfStudiesComponent from "@/features/Settings/BoardOfStudies/components/index";

import { AntdForm } from "@/core/AntdWrappers";
import {
  useAddBoardOfStudyMutation,
  useFetchFacultyOfStudyQuery,
  useListBoardOfStudyQuery,
} from "@/features/Settings/BoardOfStudies/api";

import { mapFaculty } from "@/features/Settings/BoardOfStudies/utils";

import { IBoardOfStudyType, IFaculty } from "@/features/Settings/BoardOfStudies/BoardOfStudies";

const BoardOfStudies = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();
  const [addBoardOfStudyMutation] = useAddBoardOfStudyMutation();
  const { data: fetchBoardOfStudyData } = useListBoardOfStudyQuery();
  const { data: dropdownData, isSuccess: isDropdownDataSucess } = useFetchFacultyOfStudyQuery();

  const [facultyData, setFacultyData] = useState<Array<{ value: string; label: string }>>([]);
  const [subFacultyData, setSubFacultyData] = useState<Array<{ value: string; label: string }>>([]);

  useEffect(() => {
    if (isDropdownDataSucess) {
      setFacultyData(mapFaculty(dropdownData));
    }
  }, [dropdownData, isDropdownDataSucess]);

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const handleOnCancel = () => {
    toggleModalOpen();
  };

  const handleOnSubmit = async (values: IBoardOfStudyType) => {
    const response = await addBoardOfStudyMutation({
      board_of_study: {
        name: values.name,
        code: values.code,
        faculty_of_study_uid: values.faculty_of_study_uid,
        subfaculty_of_study: values.subfaculty_of_study,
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

  const handleFacultyChange = (selectedFacultyValue: string) => {
    const selectedLevel = dropdownData?.data?.faculty?.find((level: IFaculty) => level.value === selectedFacultyValue);
    if (selectedLevel) {
      setSubFacultyData(selectedLevel.sub_faculty || []);
    }
  };

  return (
    <BoardOfStudiesComponent
      form={form}
      isModalOpen={isModalOpen}
      dataSource={fetchBoardOfStudyData?.data || []}
      toggleModalOpen={toggleModalOpen}
      handleFormSubmit={handleFormSubmit}
      handleOnCancel={handleOnCancel}
      facultyData={facultyData}
      subFacultyData={subFacultyData}
      handleFacultyChange={handleFacultyChange}
    />
  );
};

export default BoardOfStudies;
