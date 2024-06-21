import React, { useEffect, useState } from "react";
import { useFormik } from "formik";

import DepartmentComponent from "@/features/Settings/Departments/components";

import {
  useCreateNewDepartmentMutation,
  useFetchDepartmentsQuery,
  useFetchEduLevelFacultyCommYearQuery,
  useFetchSubFacultyListQuery,
} from "@/features/Settings/Departments/api";

import {
  createAcademicValidationSchema,
  createAcademicInitialValues,
  createNonAcademicValidationSchema,
  createNonAcademicInitialValues,
} from "@/features/Settings/Departments/utils";
import { ACADEMIC } from "@/features/Settings/constants";

import { ICreateDepartmentValues, IDepartment, IEduLevel, IFaculty } from "@/features/Settings/Departments/department";

const Departments: React.FC = () => {
  const [activeView, setActiveView] = useState(ACADEMIC);
  const [isCreateAcademicModalOpen, setIsCreateAcademicModalOpen] = useState(false);

  const [activeDepatList, setActiveDepatList] = useState<IDepartment[]>([]);
  const [closedDepatList, setClosedDepatList] = useState<IDepartment[]>([]);
  const [nonAcademicDeptList, setNonAcademicDeptList] = useState<IDepartment[]>([]);

  const [commencementYearData, setcommencementYearData] = useState<Array<{ value: string; label: string }>>([]);
  const [eduLevelData, seteduLevelData] = useState<Array<{ value: string; label: string }>>([]);
  const [educationalUnitData, setEducationalUnitData] = useState<Array<{ value: string; label: string }>>([]);
  const [facultyData, setFacultyData] = useState<Array<{ value: string; label: string }>>([]);
  const [subFacultyData, setSubFacultyData] = useState<Array<{ value: string; label: string }>>([]);

  const toggleCreateAcademicModal = () => setIsCreateAcademicModalOpen(!isCreateAcademicModalOpen);

  //Mutation to create new admin
  const [createDepartmentsMutation] = useCreateNewDepartmentMutation();

  //Query To load Dropdowns data

  const { data: dropdownData, isSuccess: isDropdownDataSucess } = useFetchEduLevelFacultyCommYearQuery();

  //Query to fetch Department list
  const { data: departmentData, isSuccess: isDepartmentDataSucess } = useFetchDepartmentsQuery();

  const { data: listData } = useFetchSubFacultyListQuery({ value: ["sub_faculties", "edu_levels"] });

  const subFacultyOptions = listData?.data?.sub_faculties;
  const facultyOptions = listData?.data?.edu_levels;

  // Created this function to map values in original array for subfaculties from const
  const mapSubFacultyWithLabels = (subFacultyValues: string[]) => {
    return subFacultyValues.map((value) => {
      const matchingOption = subFacultyOptions?.find((option) => option.value === value);
      return matchingOption ? matchingOption.label : value;
    });
  };

  const mapEduLevelWithLabels = (eduLevels: string[]) => {
    return eduLevels.map((value) => {
      const matchingOption = facultyOptions?.find((option) => option.value === value);
      return matchingOption ? matchingOption.label : value;
    });
  };

  // This use-effect is for Creating array for three Tables
  useEffect(() => {
    if (isDepartmentDataSucess) {
      const closedAcademicDepartments: IDepartment[] = [];
      const activeAcademicDepartments: IDepartment[] = [];
      const nonAcademicDepartments: IDepartment[] = [];

      const updatedDepartments = Array.isArray(departmentData?.data)
        ? departmentData.data.map((department: IDepartment) => {
            const { subfaculty_of_study, edu_levels } = department.attributes;
            const updatedAttributes = {
              ...department.attributes,
              subfaculty_of_study: mapSubFacultyWithLabels(subfaculty_of_study),
              edu_levels: mapEduLevelWithLabels(edu_levels),
            };

            return {
              ...department,
              attributes: updatedAttributes,
            };
          })
        : [];

      updatedDepartments.forEach((department: IDepartment) => {
        const { type, status } = department.attributes;

        if (type === ACADEMIC) {
          if (status === "closed") {
            closedAcademicDepartments.push(department);
          } else if (status === "active") {
            activeAcademicDepartments.push(department);
          }
        } else {
          nonAcademicDepartments.push(department);
        }
      });
      setActiveDepatList(activeAcademicDepartments);
      setClosedDepatList(closedAcademicDepartments);
      setNonAcademicDeptList(nonAcademicDepartments);
    }
  }, [departmentData]);

  useEffect(() => {
    if (isDropdownDataSucess) {
      const eduLevels =
        dropdownData?.data?.edu_level?.map((level: IEduLevel) => ({
          value: level.value,
          label: level.label,
        })) || [];
      seteduLevelData(eduLevels);

      const facultyData =
        dropdownData?.data?.faculty?.map((level: IFaculty) => ({
          value: level.value,
          label: level.label,
        })) || [];
      setFacultyData(facultyData);

      setEducationalUnitData(dropdownData?.data?.educational_unit_list);
    }
  }, [dropdownData]);

  const handleEduLevelChange = (selectedEduLevelValue: string) => {
    const selectedLevel = dropdownData?.data?.edu_level?.find(
      (level: IEduLevel) => level.value === selectedEduLevelValue,
    );
    if (selectedLevel) {
      setcommencementYearData(selectedLevel.commencement_years || []);
    }
  };

  // onchange of Faculty, chaging subfaculty
  const handleFacultyChange = (selectedFacultyValue: string) => {
    const selectedLevel = dropdownData?.data?.faculty?.find((level: IFaculty) => level.value === selectedFacultyValue);
    if (selectedLevel) {
      setSubFacultyData(selectedLevel.sub_faculty || []);
    }
  };

  //formik configs
  const formik = useFormik({
    initialValues: activeView == ACADEMIC ? createAcademicInitialValues : createNonAcademicInitialValues,
    validationSchema: activeView == ACADEMIC ? createAcademicValidationSchema : createNonAcademicValidationSchema,
    onSubmit: (values, { setSubmitting }) => {
      handleOnCreateDepartment(values);
      setSubmitting(false);
    },
  });

  //On click of cancel button
  const handleOnCancel = () => {
    toggleCreateAcademicModal();
    formik.resetForm();
  };

  //On click of Create department button
  const handleOnCreateDepartment = async (values: any) => {
    //ICreateDepartmentValues
    const { data }: any = await createDepartmentsMutation({
      department: {
        name: values.departmentName,
        code: values.departmentCode,
        edu_unit_uid: values.eduUnit,
        faculty_of_study_uid: values.facultyOfStudy,
        subfaculty_of_study: values.subFacultyOfStudy,
        edu_levels: [values.eduLevel],
        commencement_year: values.commencementYear,
        type: activeView,
        status: "active",
      },
    });

    console.log("handleOnCreateDepartment data" + JSON.stringify(data));

    data?.success && toggleCreateAcademicModal();
    data?.success && formik.resetForm();
  };

  return (
    <>
      {activeDepatList && closedDepatList && nonAcademicDeptList && (
        <DepartmentComponent
          toggleCreateAcademicDept={toggleCreateAcademicModal}
          isCreateAcademicModalOpen={isCreateAcademicModalOpen}
          handleOnCancel={handleOnCancel}
          isLoading={false}
          formik={formik}
          activeDepatList={activeDepatList}
          closedDepatList={closedDepatList}
          nonAcademicDeptList={nonAcademicDeptList}
          eduLevelData={eduLevelData}
          commencementYearData={commencementYearData}
          educationalUnitData={educationalUnitData}
          facultyData={facultyData}
          subFacultyData={subFacultyData}
          handleFacultyChange={handleFacultyChange}
          handleEduLevelChange={handleEduLevelChange}
          activeView={activeView}
          setActiveView={setActiveView}
        />
      )}
    </>
  );
};

export default Departments;
