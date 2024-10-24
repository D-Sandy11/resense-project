import { useEffect, useState } from "react";

import BoardOfStudiesComponent from "@/features/Settings/BoardOfStudies/BoardOfStudy/components/index";

import { AntdForm } from "@/core/AntdWrappers";
import {
  useAddBoardOfStudyMutation,
  useFetchFacultyOfStudyQuery,
  useFetchSubFacultyListQuery,
  useListBoardOfStudyQuery,
} from "@/features/Settings/BoardOfStudies/BoardOfStudy/api";

import { mapFaculty } from "@/features/Settings/BoardOfStudies/BoardOfStudy/utils";
// import { mapValuesWithLabels } from "@/utils/mapKeyWithLabels";

import { IBoardOfStudies, IBoardOfStudyType, IFaculty } from "@/features/Settings/BoardOfStudies/BoardOfStudies";

const BoardOfStudy: React.FC = () => {
  const [form] = AntdForm.useForm();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [addBoardOfStudyMutation] = useAddBoardOfStudyMutation();
  const { data: fetchBoardOfStudyData } = useListBoardOfStudyQuery();
  const { data: dropdownData, isSuccess: isDropdownDataSucess } = useFetchFacultyOfStudyQuery();
  const { data: listData } = useFetchSubFacultyListQuery({ value: ["sub_faculties"] });

  const subFacultyOptions = listData?.data?.sub_faculties;

  const [facultyData, setFacultyData] = useState<Array<{ value: string; label: string }>>([]);
  const [subFacultyData, setSubFacultyData] = useState<Array<{ value: string; label: string }>>([]);
  const [modifiedFacultyList, setModifiedFacultyList] = useState<IBoardOfStudies[]>([]);

  useEffect(() => {
    if (isDropdownDataSucess) {
      setFacultyData(mapFaculty(dropdownData));
    }
  }, [dropdownData, isDropdownDataSucess]);

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const handleOnCancel = () => {
    form.resetFields();
    setSubFacultyData([]);
    toggleModalOpen();
  };

  const handleOnSubmit = async (values: IBoardOfStudyType) => {
    const subfacultyValue = Array.isArray(values.subfaculty_of_study)
      ? values.subfaculty_of_study.join(", ") // Join if it's an array
      : values.subfaculty_of_study; // Otherwise, use as is if already a string
    const response = await addBoardOfStudyMutation({
      board_of_study: {
        name: values.name,
        code: values.code,
        faculty_of_study_uid: values.faculty_of_study_uid,
        subfaculty_of_study: subfacultyValue,
      },
    });
    if (response.data?.success) {
      toggleModalOpen();
      setSubFacultyData([]);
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

  useEffect(() => {
    const modifiedFacultyListData = fetchBoardOfStudyData?.data?.map((data: IBoardOfStudies) => {
      // // const subfacultyData = data?.attributes?.subfaculty_of_study?.map((subFaculty: string) => {
      //   const labels = mapValuesWithLabels([subFaculty], subFacultyOptions);
      //   // return labels[0];
      // });

      return {
        ...data,
        attributes: {
          ...data.attributes,
          subfaculty_of_study: data?.attributes?.subfaculty_of_study,
        },
      };
    });
    setModifiedFacultyList(modifiedFacultyListData || []);
  }, [subFacultyOptions, fetchBoardOfStudyData]);

  return (
    <BoardOfStudiesComponent
      form={form}
      isModalOpen={isModalOpen}
      dataSource={modifiedFacultyList || []}
      toggleModalOpen={toggleModalOpen}
      handleFormSubmit={handleFormSubmit}
      handleOnCancel={handleOnCancel}
      facultyData={facultyData}
      subFacultyData={subFacultyData}
      handleFacultyChange={handleFacultyChange}
    />
  );
};

export default BoardOfStudy;
