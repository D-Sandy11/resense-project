import React, { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { useFormik } from "formik";

import DepartmentComponent from "@/features/Settings/Departments/components";

import departmentsApi, {
  useCreateNewDepartmentMutation,
  useFetchCommencementYearQuery,
  useFetchDepartmentsQuery,
  useFetchEduLevelFacultyCommYearQuery,
  useFetchSubFacultyListQuery,
} from "@/features/Settings/Departments/api";
import employeeApi from "@/features/Employees/EmployeesRecords/api";

import {
  createAcademicInitialValues,
  createAcademicValidationSchema,
  createNonAcademicInitialValues,
  createNonAcademicValidationSchema,
  mapEduLevels,
  mapFaculty,
} from "@/features/Settings/Departments/utils";
import { ACADEMIC, ACTIVE, CLOSED_DEPARMENTS, NONACADEMIC, UNIVERSITY } from "@/features/Settings/constants";
import { mapValuesWithLabelsForDeparments } from "@/utils/mapKeyWithLabels";

import {
  ICreateDepartmentValues,
  IDepartment,
  IEducationalUnitOption,
  IFaculty,
} from "@/features/Settings/Departments/department2";
import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import { skipToken } from "@reduxjs/toolkit/query";

const Departments: React.FC = () => {
  const dispatch = useAppDispatch();
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);
  const orgType = attributes.organisation_type;

  const [activeView, setActiveView] = useState(ACADEMIC);
  const [isCreateAcademicModalOpen, setIsCreateAcademicModalOpen] = useState(false);

  const [activeDepatList, setActiveDepatList] = useState<IDepartment[]>([]);
  const [closedDepatList, setClosedDepatList] = useState<IDepartment[]>([]);
  const [nonAcademicDeptList, setNonAcademicDeptList] = useState<IDepartment[]>([]);

  const [eduLevel, setEduLevel] = useState("");
  const [eduUnitUid, setEduUnitUid] = useState("");
  const [eduLevelData, seteduLevelData] = useState<Array<{ value: string; label: string }>>([]);
  const [educationalUnitData, setEducationalUnitData] = useState<Array<{ value: string; label: string }>>([]);
  const [facultyData, setFacultyData] = useState<Array<{ value: string; label: string }>>([]);
  const [subFacultyData, setSubFacultyData] = useState<Array<{ value: string; label: string }>>([]);
  const [selectedClubbedVal, setSelectedClubbedVal] = useState("");
  const [isOptionTypeUniversity, setIsOptionTypeUniversity] = useState(false);

  const [searchTerm, setSearchTerm] = useState(""); // Search term state
  const [filteredDepartments, setFilteredDepartments] = useState<IDepartment[]>([]); // Filtered departments

  const location = useLocation();

  const toggleCreateAcademicModal = () => setIsCreateAcademicModalOpen(!isCreateAcademicModalOpen);

  // Mutation to create new admin
  const [createDepartmentsMutation] = useCreateNewDepartmentMutation();

  // Query to load Dropdowns data
  const { data: dropdownData, isSuccess: isDropdownDataSucess } = useFetchEduLevelFacultyCommYearQuery();

  // Query to fetch Department list
  const { data: departmentData, isSuccess: isDepartmentDataSucess } = useFetchDepartmentsQuery();

  const { data: listData } = useFetchSubFacultyListQuery({ value: ["sub_faculties", "edu_levels"] });

  // query to load commencement data
  const { data: commencementYearDetails } = useFetchCommencementYearQuery(
    eduLevel || eduUnitUid
      ? {
          uid: orgType !== UNIVERSITY ? `edu_level=${eduLevel}` : `edu_unit_uid=${eduUnitUid}`,
        }
      : skipToken,
  );

  const commencementYear = useMemo(() => {
    if (commencementYearDetails) {
      return commencementYearDetails?.data?.commencement_year?.map((ele) => ({ label: ele, value: ele }));
    }
    return [];
  }, [commencementYearDetails]);

  const subFacultyOptions = listData?.data?.sub_faculties;
  const facultyOptions = listData?.data?.edu_levels;

  useEffect(() => {
    if (isDepartmentDataSucess) {
      const closedAcademicDepartments: IDepartment[] = [];
      const activeAcademicDepartments: IDepartment[] = [];
      const nonAcademicDepartments: IDepartment[] = [];

      const updatedDepartments = Array.isArray(departmentData?.data)
        ? departmentData.data.map((department: IDepartment) => {
            const { subfaculty_of_study, edu_levels, is_seeded } = department.attributes;
            const updatedAttributes = {
              ...department.attributes,
              subfaculty_of_study: mapValuesWithLabelsForDeparments(subfaculty_of_study, subFacultyOptions, is_seeded),
              edu_levels: mapValuesWithLabelsForDeparments(edu_levels, facultyOptions, is_seeded),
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
          if (status === CLOSED_DEPARMENTS) {
            closedAcademicDepartments.push(department);
          } else if (status === ACTIVE) {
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
  }, [departmentData, isDepartmentDataSucess]);

  useEffect(() => {
    if (isDropdownDataSucess) {
      seteduLevelData(mapEduLevels(dropdownData));
      setFacultyData(mapFaculty(dropdownData));
      setEducationalUnitData(dropdownData?.data?.educational_unit_list ?? []);
    }
  }, [dropdownData, isDropdownDataSucess, attributes]);

  const handleEduLevelChange = (selectedEduLevelValue: string) => {
    setEduLevel(selectedEduLevelValue);
    // Checked with conststants
    const validValues = ["b_ug", "c_pg", "d_phd"];
    validValues?.includes(selectedEduLevelValue) ? setSelectedClubbedVal("UG/PG/PHD") : setSelectedClubbedVal("");
    if (orgType !== UNIVERSITY) {
      formik.setFieldValue("commencementYear", "");
    }
  };

  const handleFacultyChange = (selectedFacultyValue: string) => {
    const selectedLevel = dropdownData?.data?.faculty?.find((level: IFaculty) => level.value === selectedFacultyValue);
    formik.setFieldValue("subFacultyOfStudy", []);
    if (selectedLevel) {
      setSubFacultyData(selectedLevel.sub_faculty || []);
    }
  };

  // formik configs
  const formik = useFormik({
    initialValues: activeView === ACADEMIC ? createAcademicInitialValues : createNonAcademicInitialValues,
    validationSchema:
      activeView === ACADEMIC
        ? createAcademicValidationSchema(attributes.organisation_type)
        : createNonAcademicValidationSchema(attributes.organisation_type),
    onSubmit: (values, { setSubmitting }) => {
      handleOnCreateDepartment(values as unknown as ICreateDepartmentValues);
      setSubmitting(false);
    },
  });

  const handleOnCancel = () => {
    toggleCreateAcademicModal();
    setSelectedClubbedVal("");
    formik.resetForm();
  };

  const handleOnCreateDepartment = async (values: ICreateDepartmentValues) => {
    const code = values.showPrefix ? values.deptCodePreFix + values.departmentCode : values.departmentCode;
    const response = await createDepartmentsMutation({
      department: {
        name: values.departmentName,
        code: code,
        edu_unit_uid: values.eduUnit,
        faculty_of_study_uid: values.facultyOfStudy,
        subfaculty_of_study: values.subFacultyOfStudy,
        edu_levels: [values.eduLevel ?? ""],
        commencement_year: values.commencementYear,
        type: activeView,
        status: ACTIVE,
        run_programs_under_department: values.run_programs_under_department,
        is_this_first_year_ug_department: values.is_this_first_year_ug_department,
        is_code_prefixed_with_edu_unit: values.showPrefix,
      },
    });

    if (response?.data?.success) {
      toggleCreateAcademicModal();
      setSelectedClubbedVal("");
      formik.resetForm();
      dispatch(employeeApi.util.invalidateTags(["employeeDropdownList"]));
      dispatch(departmentsApi.util.invalidateTags(["departmentList", "deparmentDropdownList"]));
    }
  };

  // This is for changing preFix and  Clearing it.I
  const onEduUnitChanged = (option: IEducationalUnitOption) => {
    setEduUnitUid(option?.value);
    formik.setFieldValue("commencementYear", "");
    if (option?.type === "university") {
      setIsOptionTypeUniversity(true);
      formik.setFieldValue("deptCodePreFix", "");
    } else {
      setIsOptionTypeUniversity(false);
      formik.setFieldValue("deptCodePreFix", option?.code);
    }
  };

  const handleOnSearch = (value: string) => {
    setSearchTerm(value.trim()); // Update the search term
  };

  // Filter the departments based on department name and department code
  const filterDepartments = (departmentsList: IDepartment[]) => {
    if (!searchTerm) return departmentsList; // If no search term, return the full list
    return departmentsList.filter((dept) => {
      const matchesDepartmentName = dept.attributes.name?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDepartmentCode = dept.attributes.code?.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesDepartmentName || matchesDepartmentCode;
    });
  };

  useEffect(() => {
    const isActiveDepartmentRoute = location.pathname.includes("active-Departments");

    if (activeView === ACADEMIC) {
      // Use the current route to determine which list to use
      const departmentsToFilter = isActiveDepartmentRoute ? activeDepatList : closedDepatList;
      setFilteredDepartments(filterDepartments(departmentsToFilter));
    } else if (activeView === NONACADEMIC) {
      setFilteredDepartments(filterDepartments(nonAcademicDeptList));
    }
  }, [searchTerm, activeDepatList, closedDepatList, nonAcademicDeptList, activeView, location.pathname]);

  const handleShowPrefix = (e: boolean) => {
    formik.setFieldValue("showPrefix", e);
  };

  const handleRunProgram = (e: string) => {
    formik.setFieldValue("run_programs_under_department", e);
  };

  const handleFirstYearUGDepartmentChanged = (e: string) => {
    if (e) {
      const UGObject = eduLevelData.find((ele) => ele.label === "UG");
      formik.setFieldValue("eduLevel", (UGObject?.value || "") as string);
      formik.setFieldValue("facultyOfStudy", "");
      formik.setFieldValue("subFacultyOfStudy", []);

      handleEduLevelChange((UGObject?.value || "") as string);
    }
    formik.setFieldValue("is_this_first_year_ug_department", e);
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
          filteredDepartments={filteredDepartments}
          eduLevelData={eduLevelData}
          commencementYearData={commencementYear}
          educationalUnitData={educationalUnitData}
          facultyData={facultyData}
          subFacultyData={subFacultyData}
          handleFacultyChange={handleFacultyChange}
          handleEduLevelChange={handleEduLevelChange}
          activeView={activeView}
          setActiveView={setActiveView}
          organisationType={attributes.organisation_type}
          onEduUnitChanged={onEduUnitChanged}
          selectedClubbedVal={selectedClubbedVal}
          handleOnSearch={handleOnSearch}
          handleShowPrefix={handleShowPrefix}
          handleRunProgram={handleRunProgram}
          handleFirstYearUGDepartmentChanged={handleFirstYearUGDepartmentChanged}
          isOptionTypeUniversity={isOptionTypeUniversity}
        />
      )}
    </>
  );
};

export default Departments;
