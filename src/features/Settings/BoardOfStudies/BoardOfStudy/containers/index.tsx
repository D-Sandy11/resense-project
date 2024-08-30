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
import { mapValuesWithLabels } from "@/utils/mapKeyWithLabels";

import { IBoardOfStudies, IBoardOfStudyType, IFaculty } from "@/features/Settings/BoardOfStudies/BoardOfStudies";
import { IErrorResponse } from "@/features/Settings/settings";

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
    } else {
      const error = response.error as IErrorResponse;

      const fieldErrors = Object.entries(error.data).map(([field, errorMessages]) => ({
        name: field,
        errors: Array.isArray(errorMessages) ? errorMessages : [errorMessages as string],
      }));
      form.setFields(fieldErrors);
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
    const modifiedFacultyListData = fetchBoardOfStudyData?.data.map((data: IBoardOfStudies) => {
      const subfacultyData = data?.attributes?.subfaculty_of_study?.map((subFaculty: string) => {
        const labels = mapValuesWithLabels([subFaculty], subFacultyOptions);
        return labels[0];
      });

      return {
        ...data,
        attributes: {
          ...data.attributes,
          subfaculty_of_study: subfacultyData,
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
