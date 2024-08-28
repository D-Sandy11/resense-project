/* eslint-disable @typescript-eslint/no-explicit-any */
import { PROGRAM_TYPES } from "@/features/Settings/constants";
import ProgramInfoModal from "../../SharedComponents/ProgramInfoModal";
import { useFetchProgramStructureConstantsQuery } from "@/features/Settings/AcademicMasters/ProgramStructures/api";
import React, { useEffect, useState } from "react";
import {
  useFetchCommYearOptionsQuery,
  useFetchDepartmentsOptionsQuery,
  useFetchEducationalUnitOptionsQuery,
  useFetchEduLevelFacultyCommYearOptionsQuery,
  useFetchFacultySubFacultyOptionsQuery,
  useFetchParentProgramOptionsQuery,
  useFetchYearOfImplementationOptionsQuery,
  useValidateProgramNameMutation,
} from "../../api";
import { FORM_KEYS } from "../../constants";
import { IErrorResponse } from "@/features/Settings/settings";
import { RootState } from "@/redux/store";
import { useAppSelector } from "@/redux/reduxHooks";
import { AntdForm } from "@/core/AntdWrappers";
import { skipToken } from "@reduxjs/toolkit/query";

const {
  SUB_FACULTY_OF_STUDY,
  FACULTY_OF_STUDY,
  IS_BLUNODE_PROGRAM_CODE,
  EDUCATION_LEVEL,
  COMMENCEMENT_YEAR,
  YEAR_OF_IMPLEMENTATION,
  DEPARTMENT,
} = FORM_KEYS;

const ProgramInfoContainer: React.FC<any> = ({ form }) => {
  const [facultyDisabled, setFacultyDisabled] = useState(false);

  //blunode Program code value
  const selectedBlunodeProgramCode = AntdForm.useWatch(IS_BLUNODE_PROGRAM_CODE, form);
  const selectedEducationLevel = AntdForm.useWatch(EDUCATION_LEVEL, form);
  const selectedDepartment = AntdForm.useWatch(DEPARTMENT, form);
  const selectedSubFacultyOfStudy = AntdForm.useWatch(SUB_FACULTY_OF_STUDY, form);
  const selectedCommencementYear = AntdForm.useWatch(COMMENCEMENT_YEAR, form);

  const {
    data: {
      attributes: { org_uid, organisation_type },
    },
  } = useAppSelector((state: RootState) => state.login);

  // Query to fetch Educational Units data
  const { data: educationalUnits } = useFetchEducationalUnitOptionsQuery({ type: "f" });

  // Query to fetch system constants
  const { data: systemConstantsData } = useFetchProgramStructureConstantsQuery({
    value: [PROGRAM_TYPES],
  });

  // Query to fetch Education level data
  const { data: educationLevelAndCommencementYear } = useFetchEduLevelFacultyCommYearOptionsQuery({});

  // Query to fetch Departments data
  const { data: departmentsData } = useFetchDepartmentsOptionsQuery(
    selectedEducationLevel ? { edu_level: selectedEducationLevel } : skipToken,
  );

  // Query to fetch Commencement year  data
  const { data: commencementYearData } = useFetchCommYearOptionsQuery({ org_uid: org_uid });

  // Query to fetch Departments data
  const { data: parentProgramData } = useFetchParentProgramOptionsQuery({});

  // Query to fetch faculty subfaculty data
  const { data: facultySubFacultyData, isFetching } = useFetchFacultySubFacultyOptionsQuery(
    selectedDepartment ? { dept_uid: selectedDepartment } : skipToken,
  );

  // Query to fetch Year of implementation data
  const { data: yearOfImplementationData } = useFetchYearOfImplementationOptionsQuery(
    selectedCommencementYear
      ? {
          year: selectedCommencementYear,
        }
      : skipToken,
  );

  const programTypesOptions = systemConstantsData?.data?.[PROGRAM_TYPES];
  const facultyData = facultySubFacultyData?.data || [];

  //parent program options with NA value
  const parentProgramOptions = parentProgramData?.data?.program_list
    ? [{ value: "NA", label: "NA" }, ...parentProgramData.data.program_list]
    : [{ value: "NA", label: "NA" }];

  // validate program name
  const [validateProgramNameMutation] = useValidateProgramNameMutation();

  //Handle on program change
  const handleOnProgramName = async (event: any) => {
    const programName = event.target.value;
    const response = await validateProgramNameMutation({
      programs: {
        name: programName,
      },
    });

    if (response?.data?.success) {
      form.setFieldValue(FORM_KEYS.PROGRAM_NAME, programName);
    } else {
      const error = response.error as IErrorResponse;
      form.setFields([
        {
          name: FORM_KEYS.PROGRAM_NAME,
          errors: [`${error.data.base[0] || "Something went wrong"}`],
        },
      ]);
    }
  };

  //Handle on Education level change
  const handleOnEducationlevelChange = () => {
    form.setFieldsValue({
      [DEPARTMENT]: undefined,
      [FACULTY_OF_STUDY]: undefined,
      [SUB_FACULTY_OF_STUDY]: undefined,
    });
    setFacultyDisabled(false);
  };

  //Handle on Department change
  const handleOnDepartmentChange = () => {
    form.setFieldsValue({
      [FACULTY_OF_STUDY]: undefined,
      [SUB_FACULTY_OF_STUDY]: undefined,
    });

    if (facultyData && facultyData?.length > 0) {
      updateFacultyAndSubFaculty(facultyData);
    }
  };

  const updateFacultyAndSubFaculty = (facultyData: any) => {
    form.setFieldsValue({
      [FACULTY_OF_STUDY]: facultyData[0]?.value,
    });
    setFacultyDisabled(true);

    // Check if there's only one sub-faculty and set it as default
    if (facultyData[0]?.sub_faculties?.length === 1) {
      form.setFieldsValue({
        [SUB_FACULTY_OF_STUDY]: facultyData[0]?.sub_faculties[0]?.value,
      });
    }
  };

  const handleOnCommencementYearChange = () => {
    form.setFieldsValue({ [YEAR_OF_IMPLEMENTATION]: null });
  };

  // Effect to update form fields when data is fetched
  useEffect(() => {
    if (facultyData && !isFetching) {
      updateFacultyAndSubFaculty(facultyData);
    }
  }, [facultyData, isFetching]);

  return (
    <ProgramInfoModal
      programTypesOptions={programTypesOptions}
      departmentOptions={departmentsData?.data}
      eduLevelOptions={educationLevelAndCommencementYear?.data?.edu_level}
      facultiesOptions={facultyData}
      subFacultiesOptions={facultyData[0]?.sub_faculties}
      commencementYearOptions={commencementYearData?.data?.academic_years_dropdown}
      parentProgramOptions={parentProgramOptions}
      educationalUnitOptions={educationalUnits?.data?.educational_unit_list}
      yearOfImplementationOptions={yearOfImplementationData?.data?.academic_years_dropdown}
      handleOnProgramName={handleOnProgramName}
      handleOnEducationlevelChange={handleOnEducationlevelChange}
      handleOnDepartmentChange={handleOnDepartmentChange}
      handleOnCommencementYearChange={handleOnCommencementYearChange}
      facultyDisabled={facultyDisabled}
      orgType={organisation_type}
      selectedBlunodeProgramCode={selectedBlunodeProgramCode}
      selectedEducationLevel={selectedEducationLevel}
      selectedSubFacultyOfStudy={selectedSubFacultyOfStudy}
      isCreate={true}
    />
  );
};

export default ProgramInfoContainer;
