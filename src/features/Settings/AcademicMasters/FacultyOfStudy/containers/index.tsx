import React, { useEffect, useState } from "react";

import { useFormik } from "formik";
import { useAppDispatch } from "@/redux/reduxHooks";

import FacultyOfStudyComponent from "@/features/Settings/AcademicMasters/FacultyOfStudy/components";

import {
  useCreateNewFacultyOfStudyMutation,
  useFetchFacultyOfStudyListQuery,
  useFetchOrgSpecificSubFacultyListQuery,
} from "@/features/Settings/AcademicMasters/FacultyOfStudy/api";
import departmentsApi from "@/features/Settings/Departments/api";
import boardOfStudyApi from "@/features/Settings/BoardOfStudies/BoardOfStudy/api";

import { facultyInitialValues, validationSchema } from "@/features/Settings/AcademicMasters/FacultyOfStudy/utils";
import {
  ICreateFacultyResponse,
  IData,
  IFacultyData,
  ISubFacultyAttributes,
  ISubFacultyOption,
  IfacultyAndSubFacultyDetails,
} from "@/features/Settings/AcademicMasters/FacultyOfStudy/faculty";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";

const { BOARD_OF_STUDY_DROPDOWN } = API_TAG_TYPES;

const FacultyOfStudy: React.FC = () => {
  // Create new faculty of study modal state and toggle function
  const dispatch = useAppDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  // Query to fetch faculty of Study list
  const { data: facultyOfStudyList, isLoading } = useFetchFacultyOfStudyListQuery();

  // Query to fetch sub-faculty list
  const { data: subFacultyListData } = useFetchOrgSpecificSubFacultyListQuery();

  // Mutation to create new admin
  const [createNewFacultyOfStudyMutation] = useCreateNewFacultyOfStudyMutation();

  const subFacultyOptions = subFacultyListData?.data?.sub_faculties;
  const facultyListData = facultyOfStudyList?.data;

  //To maintain modified faculty list for table
  const [modifiedFacultyList, setModifiedFacultyList] = useState<IFacultyData[]>([]);

  //formik configs
  const formik = useFormik({
    initialValues: facultyInitialValues,
    validationSchema: validationSchema,
    onSubmit: (values) => handleFormSubmit(values),
  });

  //On click of create new faculty of study button
  const handleFormSubmit = async (values: IfacultyAndSubFacultyDetails) => {
    const facultyData: IData = {
      faculty: {
        name: values.facultyOfStudy,
        sub_faculties: values.subFacultyOfStudy.map((subFaculty) => ({ name: subFaculty })),
      },
    };
    const response: ICreateFacultyResponse = await createNewFacultyOfStudyMutation(facultyData);
    const { data } = response;
    if (data?.success) {
      toggleModal();
      formik.resetForm();
      dispatch(departmentsApi.util.invalidateTags(["deparmentDropdownList"]));
      dispatch(boardOfStudyApi.util.invalidateTags([BOARD_OF_STUDY_DROPDOWN]));
    }
  };

  //On click of cancel button
  const handleOnCancel = () => {
    toggleModal();
    formik.resetForm();
  };

  //As per the discussion, Adding label of selected action to show it in the column of the table og the faculty list
  useEffect(() => {
    const modifiedFacultyListData = facultyListData?.map((faculty: IFacultyData) => {
      return {
        ...faculty,
        attributes: {
          ...faculty.attributes,
          sub_faculties: {
            data: faculty.attributes.sub_faculties.data.map((subFaculty: ISubFacultyAttributes) => {
              const key = subFaculty.attributes.subfaculty_key;
              const matchingOption = subFacultyOptions?.find((option: ISubFacultyOption) => option.value === key);

              return {
                ...subFaculty,
                attributes: {
                  ...subFaculty.attributes,
                  label: matchingOption ? matchingOption.label : undefined,
                },
              };
            }),
          },
        },
      };
    });

    setModifiedFacultyList(modifiedFacultyListData || []);
  }, [subFacultyOptions, facultyListData]);

  return (
    <FacultyOfStudyComponent
      isModalOpen={isModalOpen}
      handleCreateFacultyClick={toggleModal}
      formik={formik}
      handleOnCancel={handleOnCancel}
      facultyOfStudyList={modifiedFacultyList || []}
      isLoading={isLoading && modifiedFacultyList.length === 0}
      subFacultyOptions={subFacultyOptions || []}
    />
  );
};

export default FacultyOfStudy;
