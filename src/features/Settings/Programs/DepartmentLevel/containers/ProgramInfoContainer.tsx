/* eslint-disable @typescript-eslint/no-explicit-any */
import { PROGRAM_TYPES } from "@/features/Settings/constants";
import ProgramInfoModal from "../../SharedComponents/ProgramInfoModal";
import { useFetchProgramStructureConstantsQuery } from "@/features/Settings/AcademicMasters/ProgramStructures/api";
import React, { useState } from "react";
import {
  useFetchCommYearOptionsQuery,
  useFetchDepartmentsOptionsQuery,
  useFetchEducationalUnitOptionsQuery,
  useFetchEduLevelFacultyCommYearOptionsQuery,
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
} = FORM_KEYS;

const ProgramInfoContainer: React.FC<any> = ({ form }) => {
  const [facultyOptions, setFacultyOptions] = useState<any>([]);
  const [subFacultyOptions, setSubFacultyOptions] = useState<any>([]);
  const [facultyDisabled, setFacultyDisabled] = useState(true);
  const [subFacultyDisabled, setSubFacultyDisabled] = useState(true);

  //blunode Program code value
  const selectedBlunodeProgramCode = AntdForm.useWatch(IS_BLUNODE_PROGRAM_CODE, form);
  const selectedEducationLevel = AntdForm.useWatch(EDUCATION_LEVEL, form);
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

  // Query to fetch Departments data
  const { data: departmentsData } = useFetchDepartmentsOptionsQuery({});

  // Query to fetch Education level data
  const { data: educationLevelAndCommencementYear } = useFetchEduLevelFacultyCommYearOptionsQuery({});

  // Query to fetch Commencement year  data
  const { data: commencementYearData } = useFetchCommYearOptionsQuery({ org_uid: org_uid });

  // Query to fetch Departments data
  const { data: parentProgramData } = useFetchParentProgramOptionsQuery({});

  // Query to fetch Year of implementation data
  const { data: yearOfImplementationData } = useFetchYearOfImplementationOptionsQuery(
    selectedCommencementYear
      ? {
          year: selectedCommencementYear,
        }
      : skipToken,
  );

  const programTypesOptions = systemConstantsData?.data?.[PROGRAM_TYPES];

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

  //Handle on Department change
  const handleOnDepartmentChange = (value: any) => {
    const selectedDepartment = departmentsData?.data?.find((dept: any) => dept.value === value);
    const faculties = selectedDepartment?.faculties || [];

    if (faculties.length > 0 && faculties[0].value) {
      setFacultyOptions(faculties.map((fac: any) => ({ value: fac.value, label: fac.label })));
      setFacultyDisabled(true);

      // Handle sub-faculties based on the first faculty
      const subFaculties = faculties[0].sub_faculties;
      setSubFacultyOptions(subFaculties);

      if (subFaculties.length === 1) {
        form.setFieldsValue({ [SUB_FACULTY_OF_STUDY]: subFaculties[0].value });
        setSubFacultyDisabled(true);
      } else {
        setSubFacultyDisabled(false);
      }
    } else {
      setFacultyOptions([]);
      setSubFacultyOptions([]);
      setFacultyDisabled(false);
      setSubFacultyDisabled(false);
      form.setFields([
        {
          name: FACULTY_OF_STUDY,
          errors: ["Required Field"],
        },
        {
          name: SUB_FACULTY_OF_STUDY,
          errors: ["Required Field"],
        },
      ]);
    }

    // Reset faculty and sub-faculty fields if department has no faculty
    form.setFieldsValue({
      [FACULTY_OF_STUDY]: faculties[0]?.value || null,
      [SUB_FACULTY_OF_STUDY]: faculties[0]?.sub_faculties[0]?.value || null,
    });
  };

  const handleFacultyChange = (value: any) => {
    const selectedFaculty = facultyOptions.find((fac: any) => fac.value === value);
    const subFaculties: any = selectedFaculty?.sub_faculties || [];

    setSubFacultyOptions(subFaculties);

    if (subFaculties.length === 1) {
      form.setFieldsValue({ [SUB_FACULTY_OF_STUDY]: subFaculties[0].value });
      setSubFacultyDisabled(true);
    } else {
      setSubFacultyDisabled(false);
    }
  };

  const handleOnCommencementYearChange = () => {
    form.setFieldsValue({ [YEAR_OF_IMPLEMENTATION]: null });
  };

  return (
    <ProgramInfoModal
      programTypesOptions={programTypesOptions}
      departmentOptions={departmentsData?.data}
      eduLevelOptions={educationLevelAndCommencementYear?.data?.edu_level}
      facultiesOptions={facultyOptions}
      subFacultiesOptions={subFacultyOptions}
      commencementYearOptions={commencementYearData?.data?.academic_years_dropdown}
      parentProgramOptions={parentProgramOptions}
      educationalUnitOptions={educationalUnits?.data?.educational_unit_list}
      yearOfImplementationOptions={yearOfImplementationData?.data?.academic_years_dropdown}
      handleOnProgramName={handleOnProgramName}
      handleOnDepartmentChange={handleOnDepartmentChange}
      handleFacultyChange={handleFacultyChange}
      handleOnCommencementYearChange={handleOnCommencementYearChange}
      facultyDisabled={facultyDisabled}
      subFacultyDisabled={subFacultyDisabled}
      orgType={organisation_type}
      selectedBlunodeProgramCode={selectedBlunodeProgramCode}
      selectedEducationLevel={selectedEducationLevel}
      selectedSubFacultyOfStudy={selectedSubFacultyOfStudy}
      isCreate={true}
    />
  );
};

export default ProgramInfoContainer;
